import Breadcrumb from "../components/Breadcrumb";

export default function About() {
  return (
    <>
      <Breadcrumb title="About Us" current="About Us" />
      <section
    className="ed-about ed-about--style2 section-gap position-relative background-image"
    style={{ backgroundImage: 'url("assets/images/section-bg-5.png")' }}
  >
    <div className="container ed-container">
      <div className="row align-items-center">
        <div className="col-lg-6 col-12">
          {/* About Images  */}
          <img src="assets/images/asfa.webp" alt="about-img-1" width="100%" />
        </div>
        <div className="col-lg-6 col-12">
          {/* About Content  */}
          <div className="ed-about__content">
            <div className="ed-section-head">
              <h3 className=""> About Us </h3>
              <p className="ed-section-head__text">
                Elite Stars Easy Learn Institute- A destination for aspirants
                who are seeking to advance their awareness and to excel, in
                academics or revamp their careers. We guide, we mould, we refine
                you, and stride together to fulfill your destiny and see you
                smile. Our unique, positive approach to the courses makes them
                highly effective and we tailor them to meet your requirements,
                which create our environment dynamic, comprehensive, and
                fascinating. We rely on the latest tools to enhance teaching and
                thus learning becomes an effortless process.
              </p>
              <h4 className=""> KEY FEATURES</h4>
            </div>
            <div className="ed-about__feature">
              <ul className="ed-about__features-list">
                <li>
                  <img
                    src="assets/images/icons/icon-check-blue.svg"
                    alt="icon-check-blue"
                  />
                  Comprehensive Course Offerings
                </li>
                <li>
                  <img
                    src="assets/images/icons/icon-check-blue.svg"
                    alt="icon-check-blue"
                  />
                  Expert Faculty
                </li>
                <li>
                  <img
                    src="assets/images/icons/icon-check-blue.svg"
                    alt="icon-check-blue"
                  />
                  Interactive Learning Environment
                </li>
                <li>
                  <img
                    src="assets/images/icons/icon-check-blue.svg"
                    alt="icon-check-blue"
                  />
                  Personalized Attention
                </li>
                <li>
                  <img
                    src="assets/images/icons/icon-check-blue.svg"
                    alt="icon-check-blue"
                  />
                  Practical Application
                </li>
                <li>
                  <img
                    src="assets/images/icons/icon-check-blue.svg"
                    alt="icon-check-blue"
                  />
                  Flexible Learning Options
                </li>
                <li>
                  <img
                    src="assets/images/icons/icon-check-blue.svg"
                    alt="icon-check-blue"
                  />
                  Career Support Services
                </li>
                <li>
                  <img
                    src="assets/images/icons/icon-check-blue.svg"
                    alt="icon-check-blue"
                  />
                  State-of-the-Art Facilities
                </li>
                <li>
                  <img
                    src="assets/images/icons/icon-check-blue.svg"
                    alt="icon-check-blue"
                  />
                  Continuous Improvement
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section className="ed-why-choose ed-why-choose--style3 section-gap position-relative">
    <div className="container ed-container">
      <div className="row">
        <div className="col-lg-6 col-12">
          <div className="ed-w-choose__content">
            <div className="ed-section-head">
              <h3>Our Vision </h3>
              <p className="ed-section-head__text">
                ELITE STARS EASY LEARN INSTITUTE aims to mark a distinction in
                the field of training and education by directing on methodology,
                technology, pertinent environment and support related
                educational activities. It is based on the culture of
                excellence, output oriented, and innovation.
              </p>
              <h3>Our Mission</h3>
              <p className="ed-section-head__text">
                To provide the required support to the needs of individuals in
                the form of advance skill sets, this will help create an
                environment that constitutes towards stimulation for growth for
                further enhancements. The endeavour is to enhance the skill set
                of hopefuls who find it incredibly difficult to cope up and to
                advance in their current jobs by acquiring and learning the
                necessary and obligatory pre-requisite.
              </p>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-12">
          <div className="ed-about__images ed-about__images--style2">
            <div className="ed-about__main-img-style2">
              <img
                className="ed-about__main-img-1"
                src="assets/images/about/about-2/about-img-1.png"
                alt="about-img-1"
              />
              <img
                className="ed-about__main-img-2"
                src="assets/images/about/about-2/about-img-2.png"
                alt="about-img-1"
              />
            </div>
            <div className="counter-card updown-ani">
              <div className="counter-card__icon">
                <i className="fi fi-rr-graduation-cap" />
              </div>
              <div className="counter-card__info">
                <h4>
                  <span className="counter">9394</span>+
                </h4>
                <p>Enrolled Learners</p>
              </div>
            </div>
            <div className="ed-about__shapes">
              <img
                className="ed-about__shape-1"
                src="assets/images/about/about-2/shape-1.svg"
                alt="shape-1"
              />
              <img
                className="ed-about__shape-2"
                src="assets/images/about/about-2/shape-2.svg"
                alt="shape-2"
              />
              <img
                className="ed-about__shape-3 rotate-ani"
                src="assets/images/about/about-2/shape-3.svg"
                alt="shape-3"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <style
    dangerouslySetInnerHTML={{
      __html:
        "\n                        .ed-about__main-img-2 {\n    width: 258px;\n    height: 370px;\n    object-fit: cover;\n    border-radius: 86px 0px 86px 0px;\n    margin-top: 130px;\n}\n                    "
    }}
  />
  <section className="ed-funfact ed-funfact--style2">
    <div className="container ed-container position-relative">
      <div className="ed-funfact__inner">
        <div className="row g-0 justify-content-between">
          {/* Single Counter  */}
          <div className="col-xl-auto col-lg-3 col-md-6 col-6">
            <div
              className="ed-funfact__counter wow fadeInUp"
              data-wow-delay=".3s"
              data-wow-duration="1s"
            >
              <h4 className="color-text-1">
                <span className="counter">5000</span>+
              </h4>
              <p>Student</p>
            </div>
          </div>
          {/* Single Counter  */}
          <div className="col-xl-auto col-lg-3 col-md-6 col-6">
            <div
              className="ed-funfact__counter wow fadeInUp"
              data-wow-delay=".5s"
              data-wow-duration="1s"
            >
              <h4 className="color-text-2">
                <span className="counter">100</span>+
              </h4>
              <p>Courses</p>
            </div>
          </div>
          {/* Single Counter  */}
          <div className="col-xl-auto col-lg-3 col-md-6 col-6">
            <div
              className="ed-funfact__counter wow fadeInUp"
              data-wow-delay=".7s"
              data-wow-duration="1s"
            >
              <h4 className="color-text-3">
                <span className="counter">10</span>+
              </h4>
              <p>Certified Teachers</p>
            </div>
          </div>
          {/* Single Counter  */}
          <div className="col-xl-auto col-lg-3 col-md-6 col-6">
            <div
              className="ed-funfact__counter wow fadeInUp"
              data-wow-delay=".9s"
              data-wow-duration="1s"
            >
              <h4 className="color-text-4">
                <span className="counter">2</span>+
              </h4>
              <p>Branches</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
    </>
  );
}
