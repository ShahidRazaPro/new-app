"use client";

const testimonialsData = [
  {
    name: "John Smith",
    role: "Science Student",
    image: "assets/images/testimonial/testimonial-1/author-1.png",
    bgClass: "bg-color-1",
    text:
      "Attending EduVibe School of Business was one of the best decisions I've ever made. The curriculum was practical and industry-focused, and I was able to apply what I learned in the classroom."
  },
  {
    name: "Franklin Chen",
    role: "Art Student",
    image: "assets/images/testimonial/testimonial-1/author-2.png",
    bgClass: "bg-color-2",
    text:
      "Attending EduVibe School of Business was one of the best decisions I've ever made. The curriculum was practical and industry-focused."
  },
  {
    name: "James Parker",
    role: "Math Student",
    image: "assets/images/testimonial/testimonial-1/author-3.png",
    bgClass: "bg-color-3",
    text:
      "Attending EduVibe School of Business was one of the best decisions I've ever made. The curriculum was practical and industry-focused."
  },
  {
    name: "Charles Morgan",
    role: "Globe Student",
    image: "assets/images/testimonial/testimonial-1/author-4.png",
    bgClass: "bg-color-4",
    text:
      "Attending EduVibe School of Business was one of the best decisions I've ever made. The curriculum was practical and industry-focused."
  },
  {
    name: "James Parker",
    role: "Math Student",
    image: "assets/images/testimonial/testimonial-1/author-3.png",
    bgClass: "bg-color-3",
    text:
      "Attending EduVibe School of Business was one of the best decisions I've ever made. The curriculum was practical and industry-focused."
  }
];

export default function Testimonials() {
  return (
    <section className="ed-testimonial ed-testimonial--style3 section-gap overflow-hidden">
      <div className="container ed-container">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-12">
            <div className="ed-section-head text-center">
              <h3>OUR TESTIMONIAL</h3>
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-12">
          <div className="swiper ed-testimonial__slider-2">
            <div className="swiper-wrapper">
              {testimonialsData.map((item, index) => (
                <div className="swiper-slide" key={index}>
                  <div
                    className={`ed-testimonial__slider-item ${item.bgClass}`}
                  >
                    <ul className="ed-testimonial__rattings">
                      {[...Array(5)].map((_, i) => (
                        <li key={i}>
                          <i className="icofont-star" />
                        </li>
                      ))}
                    </ul>
                    <p className="ed-testimonial__text">
                      “ {item.text} ”
                    </p>
                    <div className="ed-testimonial__author">
                      <div className="ed-testimonial__author-img">
                        <img src={item.image} alt={item.name} />
                      </div>
                      <div className="ed-testimonial__author-info">
                        <h5>{item.name}</h5>
                        <p>{item.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="swiper-pagination" />
          </div>
        </div>
      </div>
    </section>
  );
}