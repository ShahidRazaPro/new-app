import Link from "next/link";

import Testimonials from "@/app/components/testimonials";

import CourseSlider from "@/app/components/CourseSlider";

type Post = {
  id: number;
  title: string;
  Image?: string;
  Description: string;
};

  const res = await fetch(
    "https://api.easylearnshj.com/mobileapp.asmx/blogs",
    { cache: "no-store" }
  );

  const text = await res.text();

  // ✅ SAFE JSON extract
  const start = text.indexOf("[");
  const end = text.lastIndexOf("]");
  const posts =
    start !== -1 && end !== -1
      ? JSON.parse(text.slice(start, end + 1))
      : [];

export default function Home() {
  return (
   <main>
  <div
    className="section-bg hero-bg background-image"
    style={{ backgroundImage: 'url("assets/images/hero/home-1/hero-bg.png")' }}
  >
    {/* Start Hero Area */}
    <section className="ed-hero">
      <div className="container ed-container-expand">
        {/* Hero Element Shape */}
        <div className="ed-hero__elements">
          <img
            className="element-move ed-hero__shape-1"
            src="assets/images/hero/home-1/shape-1.svg"
            alt="shape-1"
          />
          <img
            className="element-move ed-hero__shape-2"
            src="assets/images/hero/home-1/shape-2.svg"
            alt="shape-1"
          />
          <img
            className="element-move ed-hero__shape-3"
            src="assets/images/hero/home-1/shape-3.svg"
            alt="shape-1"
          />
          <img
            className="element-move ed-hero__shape-4"
            src="assets/images/hero/home-1/shape-4.svg"
            alt="shape-1"
          />
          <img
            className="element-move ed-hero__shape-5"
            src="assets/images/hero/home-1/shape-5.png"
            alt="shape-5"
          />
        </div>
        <div className="row align-items-center">
          <div className="col-lg-6 col-12">
            {/* Hero Content */}
            <div className="ed-hero__content">
              <h1 className="ed-hero__content-title ed-split-text left">
                Best <span>Online</span> Platform to Learn Everything
              </h1>
              <p className="ed-hero__content-text">
                Elite Stars Easy Learn Institute- A destination for aspirants
                who are seeking to advance their awareness and to excel, in
                academics or revamp their careers. We guide, we mould, we refine
                you, and stride together to fulfill your destiny and see you
                smile.
              </p>
              <div className="ed-hero__btn">
                <Link href="/courses" className="ed-btn">
                  Find Courses
                  <i className="fi fi-rr-arrow-small-right" />
                </Link>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-12">
            {/* Hero Image */}
            <div className="ed-hero__image">
              <img
                src="assets/images/hero/home-1/hero-img.png"
                alt="hero-img"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* End Hero Area */}
  </div>
  <CourseSlider/>
  {/* Start Features Area */}
  <section
    className="ed-about ed-about--style2 section-gap position-relative background-image"
    style={{ backgroundImage: 'url("assets/images/section-bg-5.png")' }}
  >
    <div className="container ed-container">
      <div className="row align-items-center">
        <div className="col-lg-6 col-12">
          {/* About Content  */}
          <div className="ed-about__content">
            <div className="ed-section-head">
              <span className="ed-section-head__sm-title">
                ABOUT OUR COURSES
              </span>
              <h3 className=" ">
                Learn Everything What You Want with Easy Learn Courses
              </h3>
              <p className="ed-section-head__text">
                Our unique, positive approach to the courses makes them highly
                effective and we tailor them to meet your requirements, which
                create our environment dynamic, comprehensive, and fascinating.
                We rely on the latest tools to enhance teaching and thus
                learning becomes an effortless process.
              </p>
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
                  Flexible Learning Options
                </li>
              </ul>
            </div>
            <div className="ed-about__btn">
              <Link href="/courses" className="ed-btn">
                Start Learning
                <i className="fi fi-rr-arrow-small-right" />
              </Link>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-12">
          {/* About Images  */}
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
  <section className="ed-course section-gap section-bg-1 position-relative">
    <div className="container ed-container">
      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8 col-12">
          <div className="ed-section-head text-center">
            <span className="ed-section-head__sm-title">ONLINE COURSES</span>
            <h3>Get Your Course With Us</h3>
          </div>
        </div>
      </div>
      <div className="row">
        {/* Single Course Card */}
        <div className="col-lg-6 col-xl-4 col-md-6 col-12">
          <div
            className="ed-course__card wow fadeInUp"
            data-wow-delay=".3s"
            data-wow-duration="1s"
          >
            <Link href="/courses/exam-test-preparation/ielts" className="ed-course__img">
              <img src="assets/images/10.webp" alt="course-img" />
            </Link>
            <Link href="/courses/exam-test-preparation/ielts" className="ed-course__tag">
              DURATION - HOURS
            </Link>
            <div className="ed-course__body">
              <Link href="/courses/exam-test-preparation/ielts" className="ed-course__title">
                <h5>IELTS</h5>
                <p>
                  At Elite Stars Easy Learn Institute, we are committed to
                  ensuring your success in the IELTS exam...
                </p>
              </Link>
              <div className="ed-course__bottom">
                <div className="ed-topbar__info-buttons">
                  <button
                      type="button"
                      className="register-btn"
                      data-bs-toggle="modal"
                      data-bs-target="#registerModal"
                    >
                      Apply For Free Demo Class
                    </button>
                  <Link href="/courses/exam-test-preparation/ielts">
                    <button type="button" className="login-btn">
                      Read More
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-xl-4 col-md-6 col-12">
          <div
            className="ed-course__card wow fadeInUp"
            data-wow-delay=".3s"
            data-wow-duration="1s"
          >
            <Link href="/courses/exam-test-preparation/oet" className="ed-course__img">
              <img src="assets/images/11.webp" alt="course-img" />
            </Link>
            <Link href="/courses/exam-test-preparation/oet" className="ed-course__tag">
              DURATION - HOURS
            </Link>
            <div className="ed-course__body">
              <Link href="/courses/exam-test-preparation/oet" className="ed-course__title">
                <h5>OET PREPARATION</h5>
                <p>
                  The Occupational English Test (OET) is an international
                  English language test specifically designed...
                </p>
              </Link>
              <div className="ed-course__bottom">
                <div className="ed-topbar__info-buttons">
                  <button
                      type="button"
                      className="register-btn"
                      data-bs-toggle="modal"
                      data-bs-target="#registerModal"
                    >
                      Apply For Free Demo Class
                    </button>
                  <Link href="/courses/exam-test-preparation/oet">
                    <button type="button" className="login-btn">
                      Read More
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-xl-4 col-md-6 col-12">
          <div
            className="ed-course__card wow fadeInUp"
            data-wow-delay=".3s"
            data-wow-duration="1s"
          >
            <Link href="/courses/exam-test-preparation/pte-academic" className="ed-course__img">
              <img src="assets/images/12.webp" alt="course-img" />
            </Link>
            <Link href="/courses/exam-test-preparation/pte-academic" className="ed-course__tag">
              DURATION - HOURS
            </Link>
            <div className="ed-course__body">
              <Link href="/courses/exam-test-preparation/pte-academic" className="ed-course__title">
                <h5>PTE ACADEMIC</h5>
                <p>
                  PTE Academic (Pearson Test of English Academic) is a
                  computer-based English language proficiency...
                </p>
             </Link>
              <div className="ed-course__bottom">
                <div className="ed-topbar__info-buttons">
                  <button
                      type="button"
                      className="register-btn"
                      data-bs-toggle="modal"
                      data-bs-target="#registerModal"
                    >
                      Apply For Free Demo Class
                    </button>
                  <Link href="/courses/exam-test-preparation/pte-academic">
                    <button type="button" className="login-btn">
                      Read More
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-xl-4 col-md-6 col-12">
          <div
            className="ed-course__card wow fadeInUp"
            data-wow-delay=".3s"
            data-wow-duration="1s"
          >
            <Link href="/courses/language-courses/spoken-english-basic-level" className="ed-course__img">
              <img src="assets/images/13.webp" alt="course-img" />
            </Link>
            <Link href="/courses/language-courses/spoken-english-basic-level" className="ed-course__tag">
              DURATION - HOURS
            </Link>
            <div className="ed-course__body">
              <Link href="/courses/language-courses/spoken-english-basic-level" className="ed-course__title">
                <h5>SPOKEN ENGLISH BASIC LEVEL</h5>
                <p>
                  It focuses on building a strong foundation in Spoken English
                  through interactive and engaging lessons...
                </p>
              </Link>
              <div className="ed-course__bottom">
                <div className="ed-topbar__info-buttons">
                  <button
  type="button"
  className="register-btn"
  data-bs-toggle="modal"
  data-bs-target="#registerModal"
>
  Apply For Free Demo Class
</button>
                  <Link href="/courses/language-courses/spoken-english-basic-level">
                    <button type="button" className="login-btn">
                      Read More
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-xl-4 col-md-6 col-12">
          <div
            className="ed-course__card wow fadeInUp"
            data-wow-delay=".3s"
            data-wow-duration="1s"
          >
            <Link href="/courses/language-courses/spoken-arabic-in-sharjah" className="ed-course__img">
              <img src="assets/images/14.webp" alt="course-img" />
            </Link>
            <Link href="/courses/language-courses/spoken-arabic-in-sharjah" className="ed-course__tag">
              DURATION - HOURS
            </Link>
            <div className="ed-course__body">
              <Link href="/courses/language-courses/spoken-arabic-in-sharjah" className="ed-course__title">
                <h5>SAGE COURSE IN SHARJAH</h5>
                <p>
                  This course provides comprehensive training on using Sage
                  accounting software for financial management...
                </p>
              </Link>
              <div className="ed-course__bottom">
                <div className="ed-topbar__info-buttons">
                  <button
  type="button"
  className="register-btn"
  data-bs-toggle="modal"
  data-bs-target="#registerModal"
>
  Apply For Free Demo Class
</button>
                  <Link href="/courses/language-courses/spoken-arabic-in-sharjah">
                    <button type="button" className="login-btn">
                      Read More
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-xl-4 col-md-6 col-12">
          <div
            className="ed-course__card wow fadeInUp"
            data-wow-delay=".3s"
            data-wow-duration="1s"
          >
            <Link href="/courses/it-courses/python-programming" className="ed-course__img">
              <img src="assets/images/15.webp" alt="course-img" />
            </Link>
            <Link href="/courses/it-courses/python-programming" className="ed-course__tag">
              DURATION - HOURS
           </Link>
            <div className="ed-course__body">
              <Link href="/courses/it-courses/python-programming" className="ed-course__title">
                <h5>PYTHON PROGRAMMING</h5>
                <p>
                  Python is a computer programming language often used to build
                  websites and software, automate tasks...
                </p>
              </Link>
              <div className="ed-course__bottom">
                <div className="ed-topbar__info-buttons">
                  <button
  type="button"
  className="register-btn"
  data-bs-toggle="modal"
  data-bs-target="#registerModal"
>
  Apply For Free Demo Class
</button>
                  <Link href="/courses/it-courses/python-programming">
                    <button type="button" className="login-btn">
                      Read More
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-xl-4 col-md-6 col-12">
          <div
            className="ed-course__card wow fadeInUp"
            data-wow-delay=".3s"
            data-wow-duration="1s"
          >
            <Link href="/courses/employment-soft-skills/interpersonal-skills" className="ed-course__img">
              <img src="assets/images/16.webp" alt="course-img" />
            </Link>
            <Link href="/courses/employment-soft-skills/interpersonal-skills" className="ed-course__tag">
              DURATION - HOURS
            </Link>
            <div className="ed-course__body">
              <Link href="/courses/employment-soft-skills/interpersonal-skills" className="ed-course__title">
                <h5>INTERPERSONAL SKILLS</h5>
                <p>
                  This program aims to improve personality and prepare students
                  to face professional challenges. Employers...
                </p>
              </Link>
              <div className="ed-course__bottom">
                <div className="ed-topbar__info-buttons">
                  <button
  type="button"
  className="register-btn"
  data-bs-toggle="modal"
  data-bs-target="#registerModal"
>
  Apply For Free Demo Class
</button>
                  <Link href="/courses/employment-soft-skills/interpersonal-skills">
                    <button type="button" className="login-btn">
                      Read More
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-xl-4 col-md-6 col-12">
          <div
            className="ed-course__card wow fadeInUp"
            data-wow-delay=".3s"
            data-wow-duration="1s"
          >
            <Link href="/courses/digital-marketing/digital-marketing" className="ed-course__img">
              <img src="assets/images/17.webp" alt="course-img" />
            </Link>
            <Link href="/courses/digital-marketing/digital-marketing" className="ed-course__tag">
              DURATION - HOURS
            </Link>
            <div className="ed-course__body">
              <Link href="/courses/digital-marketing/digital-marketing" className="ed-course__title">
                <h5>DIGITAL MARKETING TRAINING</h5>
                <p>
                  The Mastering Digital Marketing course is designed to provide
                  participants with comprehensive knowledge...
                </p>
              </Link>
              <div className="ed-course__bottom">
                <div className="ed-topbar__info-buttons">
                  <button
  type="button"
  className="register-btn"
  data-bs-toggle="modal"
  data-bs-target="#registerModal"
>
  Apply For Free Demo Class
</button>
                  <Link href="/courses/digital-marketing/digital-marketing">
                    <button type="button" className="login-btn">
                      Read More
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-xl-4 col-md-6 col-12">
          <div
            className="ed-course__card wow fadeInUp"
            data-wow-delay=".3s"
            data-wow-duration="1s"
          >
            <Link href="/courses/employment-soft-skills/presentation-skills" className="ed-course__img">
              <img src="assets/images/18.webp" alt="course-img" />
            </Link>
            <Link href="/courses/employment-soft-skills/presentation-skills" className="ed-course__tag">
              DURATION - HOURS
            </Link>
            <div className="ed-course__body">
              <Link href="/courses/employment-soft-skills/presentation-skills" className="ed-course__title">
                <h5>PRESENTATION SKILLS</h5>
                <p>
                  Presentation Skills Mastery is a comprehensive program
                  designed to equip participants with the essential skills...
                </p>
              </Link>
              <div className="ed-course__bottom">
                <div className="ed-topbar__info-buttons">
                  <button
  type="button"
  className="register-btn"
  data-bs-toggle="modal"
  data-bs-target="#registerModal"
>
  Apply For Free Demo Class
</button>
                  <Link href="/courses/employment-soft-skills/presentation-skills">
                    <button type="button" className="login-btn">
                      Read More
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Single Course Card */}
        {/* Single Course Card */}
        {/* Single Course Card */}
        {/* Single Course Card */}
        {/* Single Course Card */}
      </div>
    </div>
  </section>
  {/* End Course Area */}
  {/* Start Why Choose Area */}
  <section
    className="ed-why-choose section-gap background-image position-relative"
    style={{ backgroundImage: 'url("assets/images/section-bg-2.png")' }}
  >
    <img
      className="ed-w-choose__pattern-1"
      src="assets/images/why-choose/why-choose-1/pattern-1.svg"
      alt="pattern-1"
    />
    <div className="container ed-container">
      <div className="row align-items-center">
        <div className="col-lg-6 col-12">
          <div className="ed-section-head">
            <h3>Why Choose Us</h3>
          </div>
          <div className="row">
            <div className="col-lg-6">
              <div className="ed-w-choose__content">
                <div className="ed-w-choose__info">
                  {/* Single Info  */}
                  <div className="ed-w-choose__info-single">
                    <div className="ed-w-choose__info-head">
                      <div className="ed-w-choose__info-icon bg-1">
                        <img
                          src="assets/images/why-choose/why-choose-1/icon-1.svg"
                          alt="icon"
                        />
                      </div>
                      <h5>Certified Instructors</h5>
                    </div>
                    <div className="ed-w-choose__info-bottom">
                      <p>
                        To train you for any exam &amp; test preparations or job
                        oriented courses.
                      </p>
                    </div>
                  </div>
                  {/* Single Info  */}
                  <div className="ed-w-choose__info-single">
                    <div className="ed-w-choose__info-head">
                      <div className="ed-w-choose__info-icon bg-2">
                        <img
                          src="assets/images/why-choose/why-choose-1/icon-2.svg"
                          alt="icon"
                        />
                      </div>
                      <h5>Flexible Schedule</h5>
                    </div>
                    <div className="ed-w-choose__info-bottom">
                      <p>
                        Classes given at your convenient time &amp; schedule
                      </p>
                    </div>
                  </div>
                  <div className="ed-w-choose__info-single">
                    <div className="ed-w-choose__info-head">
                      <div className="ed-w-choose__info-icon bg-1">
                        <img
                          src="assets/images/why-choose/why-choose-1/icon-1.svg"
                          alt="icon"
                        />
                      </div>
                      <h5>Certified Instructors</h5>
                    </div>
                    <div className="ed-w-choose__info-bottom">
                      <p>
                        To train you for any exam &amp; test preparations or job
                        oriented courses.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="ed-w-choose__content">
                <div className="ed-w-choose__info">
                  {/* Single Info  */}
                  <div className="ed-w-choose__info-single">
                    <div className="ed-w-choose__info-head">
                      <div className="ed-w-choose__info-icon bg-1">
                        <img
                          src="assets/images/why-choose/why-choose-1/icon-1.svg"
                          alt="icon"
                        />
                      </div>
                      <h5>Individual Attention</h5>
                    </div>
                    <div className="ed-w-choose__info-bottom">
                      <p>
                        Customized training according to candidate’s
                        requirements
                      </p>
                    </div>
                  </div>
                  {/* Single Info  */}
                  <div className="ed-w-choose__info-single">
                    <div className="ed-w-choose__info-head">
                      <div className="ed-w-choose__info-icon bg-2">
                        <img
                          src="assets/images/why-choose/why-choose-1/icon-2.svg"
                          alt="icon"
                        />
                      </div>
                      <h5>Easy Access</h5>
                    </div>
                    <div className="ed-w-choose__info-bottom">
                      <p>
                        Easy Access Located in the Heart of Sharjah.
                        Well-connected.
                      </p>
                    </div>
                  </div>
                  <div className="ed-w-choose__info-single">
                    <div className="ed-w-choose__info-head">
                      <div className="ed-w-choose__info-icon bg-1">
                        <img
                          src="assets/images/why-choose/why-choose-1/icon-1.svg"
                          alt="icon"
                        />
                      </div>
                      <h5>Learning Focused Environment</h5>
                    </div>
                    <div className="ed-w-choose__info-bottom">
                      <p>Score-driven training, practical training</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-12">
          <div className="ed-w-choose__images position-relative">
            {/* Why Choose Image  */}
            <div className="ed-w-choose__main-img">
              <img
                src="assets/images/why-choose/why-choose-1/why-choose-img.png"
                alt="why-choose-img"
              />
            </div>
            {/* Counter Card */}
            <div className="counter-card updown-ani">
              <div className="counter-card__icon">
                <i className="fi fi-rr-graduation-cap" />
              </div>
              <div className="counter-card__info">
                <h4>
                  <span className="counter">69</span>K+
                </h4>
                <p>Satisfied Students</p>
              </div>
            </div>
            {/* Shapes Elements */}
            <div className="ed-w-choose__shapes">
              <img
                className="ed-w-choose__shape-1 rotate-ani"
                src="assets/images/why-choose/why-choose-1/shape-1.svg"
                alt="shape-1"
              />
              <img
                className="ed-w-choose__shape-2"
                src="assets/images/why-choose/why-choose-1/pattern-2.svg"
                alt="pattern-2"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* End Why Choose Area */}
    <Testimonials/>
  <section className="ed-contact section-gap position-relative pb-0">
    <div className="ed-contact__bg">
      <img src="assets/images/contact/contact-bg.png" alt="contact-bg" />
    </div>
    <div className="container ed-container">
      <div className="row align-items-end">
        <div className="col-lg-3 col-12">
          <div className="ed-contact__info-wrapper">
            <h4 className="ed-contact__info-title">Contact</h4>
            {/* Sigle Info  */}
            <div className="ed-contact__info-item">
              <div className="ed-contact__info-icon">
                <img
                  src="assets/images/icons/icon-phone-blue.svg"
                  alt="icon-phone-blue"
                />
              </div>
              <div className="ed-contact__info-content">
                <span>24/7 Support</span>
                <a href="tel:+971525713029">+971 52 5713 029</a>
              </div>
            </div>
            {/* Sigle Info  */}
            <div className="ed-contact__info-item">
              <div className="ed-contact__info-icon">
                <img
                  src="assets/images/icons/icon-envelope-blue.svg"
                  alt="icon-envelope-blue"
                />
              </div>
              <div className="ed-contact__info-content">
                <span>Send Message</span>
                <a href="mailto:info@easylearnshj.com">info@easylearnshj.com</a>
              </div>
            </div>
            {/* Sigle Info  */}
            <div className="ed-contact__info-item">
              <div className="ed-contact__info-icon">
                <img
                  src="assets/images/icons/icon-location-blue.svg"
                  alt="icon-location-blue"
                />
              </div>
              <div className="ed-contact__info-content">
                <span>Our Locati0n</span>
                <a href="#">
                  Office 505, 5th Floor, Rolla Mall, Al Arouba Street, Sharjah
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-8 offset-lg-1 col-12 order-class">
          {/* Contact Form */}
          <div
            className="ed-contact__form wow fadeInUp"
            data-wow-delay=".3s"
            data-wow-duration="1s"
          >
            <div className="ed-contact__form-head">
              <span className="ed-contact__form-sm-title">GET IN TOUCH</span>
              <h3 className="ed-contact__form-big-title">
                Have Any Questions About Easy Learn? Contact With Us Today
              </h3>
            </div>
            <form action="#" method="post" className="ed-contact__form-main">
              <div className="row">
                <div className="col-lg-6 col-12">
                  <div className="form-group">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Full name"
                      
                    />
                  </div>
                </div>
                <div className="col-lg-6 col-12">
                  <div className="form-group">
                    <input
                      type="tel"
                      id="number"
                      name="number"
                      placeholder="Your phone"
                      
                    />
                  </div>
                </div>
                <div className="col-12">
                  <div className="form-group">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Enter your email"
                      
                    />
                  </div>
                </div>
                <div className="col-12">
                  <div className="form-group">
                    <textarea
                      id="message"
                      name="message"
                      placeholder="How can we help you? Feel free to get in touch!"
                      
                      defaultValue={""}
                    />
                  </div>
                </div>
                <div className="col-12">
                  <div className="form-check">
                    <label
                      className="form-check-label"
                      htmlFor="flexCheckDefault"
                    >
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
                </div>
                <div className="col-12">
                  <div className="ed-contact__form-btn">
                    <button type="submit" className="ed-btn">
                      Send Your Message
                      <i className="fi fi-rr-arrow-small-right" />
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* End Funfact Area */}
  {/* Start Partner Area */}
  {/* End Partner Area */}
  {/* Start Testimonial Area */}
  {/* End Testimonial Area */}
  <div
    className="section-bg background-image"
    style={{ backgroundImage: 'url("assets/images/section-bg-3.png")' }}
  >
    {/* Start Blog Area */}
    <section className="ed-blog section-gap">
      <div className="container ed-container">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-8 col-12">
            <div className="ed-section-head text-center">
              <span className="ed-section-head__sm-title">OUR NEWS</span>
              <h3>Our New Articles</h3>
            </div>
          </div>
        </div>
        <div className="row mt-5">
          
          {posts.slice(0, 3).map((post: Post) => (
            <div className="col-lg-4 col-md-6 mb-4" key={post.id}>
              <div className="card h-100 shadow-sm">

                {post.Image && (
                  <img
                    src={post.Image}
                    className="card-img-top img-fluid"
                    alt={post.title}
                  />
                )}

                <div className="card-body">
                  <h5 className="card-title">{post.title}</h5>

                  <p className="card-text">
                    {post.Description
                      ?.replace(/<[^>]*>/g, "")
                      .split(" ")
                      .slice(0, 30)
                      .join(" ")}
                    ...
                  </p>
                </div>

                <div className="card-footer bg-white border-0">
                  <Link
                    href={`/blogs/${post.id}`}
                    className="btn btn-primary btn-sm"
                  >
                    Read More
                  </Link>
                </div>

              </div>
            </div>
        ))}
        </div>
      </div>
    </section>
    {/* End Blog Area */}
    {/* Start Call Action Area */}
    {/* End Call Action Area */}
  </div>
</main>
  );
}
