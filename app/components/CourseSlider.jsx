import Link from "next/link";

export default function CourseSlider(){
  return (
    <>
     <section className="ed-category ed-category--style2 section-gap overflow-hidden position-relative">
        <div className="container ed-container">
          <div className="row">
            <div className="col-12">
              <div className="ed-section-head text-left">
                <span className="ed-section-head__sm-title">COURSE CATEGORIES</span>
                <h3 className="ed-section-head__title m-0 ed-split-text left">
                  Top Categories You Want to Learn
                </h3>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="swiper ed-category__slider">
              <div className="swiper-wrapper">
                {/* Single Coure Card  */}
                <div className="swiper-slide">
                  <div className="ed-category__card ed-category__card--style2">
                    <div className="ed-category__img">
                      <img src="assets/images/1.webp" alt="category-img" />
                    </div>
                    <Link href="/courses/exam-test-preparation" className="ed-category__content">
                      <div className="ed-category__icon">
                        <img
                          src="assets/images/category/category-1/1.svg"
                          alt="icon"
                        />
                      </div>
                      <div className="ed-category__info">
                        <h4>Exam &amp; Test Preparation</h4>
                        <p>06 Courses</p>
                      </div>
                    </Link>
                  </div>
                </div>
                {/* Single Coure Card  */}
                <div className="swiper-slide">
                  <div className="ed-category__card ed-category__card--style2">
                    <div className="ed-category__img">
                      <img src="assets/images/2.webp" alt="category-img" />
                    </div>
                    <Link href="/courses/computer-courses" className="ed-category__content">
                      <div className="ed-category__icon">
                        <img
                          src="assets/images/category/category-1/2.svg"
                          alt="icon"
                        />
                      </div>
                      <div className="ed-category__info">
                        <h4>Computer Courses</h4>
                        <p>02 Courses</p>
                      </div>
                    </Link>
                  </div>
                </div>
                {/* Single Coure Card  */}
                <div className="swiper-slide">
                  <div className="ed-category__card ed-category__card--style2">
                    <div className="ed-category__img">
                      <img src="assets/images/3.webp" alt="category-img" />
                    </div>
                    <Link href="/courses/language-courses" className="ed-category__content">
                      <div className="ed-category__icon">
                        <img
                          src="assets/images/category/category-1/3.svg"
                          alt="icon"
                        />
                      </div>
                      <div className="ed-category__info">
                        <h4>Language Courses</h4>
                        <p>03 Courses</p>
                      </div>
                    </Link>
                  </div>
                </div>
                {/* Single Coure Card  */}
                <div className="swiper-slide">
                  <div className="ed-category__card ed-category__card--style2">
                    <div className="ed-category__img">
                      <img src="assets/images/4.webp" alt="category-img" />
                    </div>
                    <Link href="/courses/medical-healthcare" className="ed-category__content">
                      <div className="ed-category__icon">
                        <img
                          src="assets/images/category/category-1/5.svg"
                          alt="icon"
                        />
                      </div>
                      <div className="ed-category__info">
                        <h4>Medical &amp; Healthcare</h4>
                        <p>02 Courses</p>
                      </div>
                    </Link>
                  </div>
                </div>
                {/* Single Coure Card  */}
                <div className="swiper-slide">
                  <div className="ed-category__card ed-category__card--style2">
                    <div className="ed-category__img">
                      <img src="assets/images/5.webp" alt="category-img" />
                    </div>
                    <Link href="/courses/accounts-courses" className="ed-category__content">
                      <div className="ed-category__icon">
                        <img
                          src="assets/images/category/category-1/4.svg"
                          alt="icon"
                        />
                      </div>
                      <div className="ed-category__info">
                        <h4>Accounts Courses</h4>
                        <p>06 Courses</p>
                      </div>
                    </Link>
                  </div>
                </div>
                {/* Single Coure Card  */}
                <div className="swiper-slide">
                  <div className="ed-category__card ed-category__card--style2">
                    <div className="ed-category__img">
                      <img src="assets/images/6.webp" alt="category-img" />
                    </div>
                    <Link href="/courses/employment-soft-skills" className="ed-category__content">
                      <div className="ed-category__icon">
                        <img
                          src="assets/images/category/category-1/6.svg"
                          alt="icon"
                        />
                      </div>
                      <div className="ed-category__info">
                        <h4>Employment/soft Skills</h4>
                        <p>12 Courses</p>
                      </div>
                    </Link>
                  </div>
                </div>
                {/* Single Coure Card  */}
                <div className="swiper-slide">
                  <div className="ed-category__card ed-category__card--style2">
                    <div className="ed-category__img">
                      <img src="assets/images/7.webp" alt="category-img" />
                    </div>
                    <Link href="/courses/it-courses" className="ed-category__content">
                      <div className="ed-category__icon">
                        <img
                          src="assets/images/category/category-1/7.svg"
                          alt="icon"
                        />
                      </div>
                      <div className="ed-category__info">
                        <h4>IT Courses</h4>
                        <p>10 Courses</p>
                      </div>
                    </Link>
                  </div>
                </div>
                {/* Single Coure Card  */}
                <div className="swiper-slide">
                  <div className="ed-category__card ed-category__card--style2">
                    <div className="ed-category__img">
                      <img src="assets/images/8.webp" alt="category-img" />
                    </div>
                    <Link href="/courses/management-courses" className="ed-category__content">
                      <div className="ed-category__icon">
                        <img
                          src="assets/images/category/category-1/8.svg"
                          alt="icon"
                        />
                      </div>
                      <div className="ed-category__info">
                        <h4>Management Courses</h4>
                        <p>02 Courses</p>
                      </div>
                    </Link>
                  </div>
                </div>
                {/* Single Coure Card  */}
                <div className="swiper-slide">
                  <div className="ed-category__card ed-category__card--style2">
                    <div className="ed-category__img">
                      <img src="assets/images/9.webp" alt="category-img" />
                    </div>
                    <Link href="/courses/digital-marketing" className="ed-category__content">
                      <div className="ed-category__icon">
                        <img
                          src="assets/images/category/category-1/4.svg"
                          alt="icon"
                        />
                      </div>
                      <div className="ed-category__info">
                        <h4>Digital Marketing</h4>
                        <p>01 Courses</p>
                      </div>
                    </Link>
                  </div>
                </div>
                {/* Single Coure Card  */}
              </div>
              <div className="swiper-pagination d-none" />
              <div className="slider-button-group">
                <div className="slider-button-prev">
                  <i className="fi fi-rr-arrow-left" />
                </div>
                <div className="slider-button-next">
                  <i className="fi fi-rr-arrow-right" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      </>
  );
}
