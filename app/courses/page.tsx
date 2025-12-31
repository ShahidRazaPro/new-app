import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

const categories = [
  {
    name: "EXAM & TEST PREPARATION",
    slug: "exam-test-preparation",
    image: "/assets/courses/exam-test-preparation.jpg",
  },
  {
    name: "COMPUTER COURSES",
    slug: "computer-courses",
    image: "/assets/courses/computer-courses.jpg",
  },
  {
    name: "LANGUAGE COURSES",
    slug: "language-courses",
    image: "/assets/courses/language-courses.jpg",
  },
  {
    name: "MEDICAL & HEALTHCARE",
    slug: "medical-healthcare",
    image: "/assets/courses/medical-healthcare.jpg",
  },
  {
    name: "ACCOUNTS COURSES",
    slug: "accounts-courses",
    image: "/assets/courses/accounts-courses.jpg",
  },
  {
    name: "EMPLOYMENT SOFT SKILLS",
    slug: "employment-soft-skills",
    image: "/assets/courses/employment-soft-skills.jpg",
  },
  {
    name: "IT COURSES",
    slug: "it-courses",
    image: "/assets/courses/it-courses.jpg",
  },
  {
    name: "MANAGEMENT COURSES",
    slug: "management-courses",
    image: "/assets/courses/management-courses.jpg",
  },
  {
    name: "DIGITAL MARKETING",
    slug: "digital-marketing",
    image: "/assets/courses/digital-marketing.jpg",
  },
];

export default function CoursesPage() {
  return (
    <>
      <Breadcrumb title="Our Courses" current="Our Courses" />

      <main style={{ padding: "40px" }}>
        <div className="row">
          {categories.map((cat) => (
            <div
              className="col-lg-6 col-xl-4 col-md-6 col-12"
              key={cat.slug}
            >
              <div
                className="ed-course__card wow fadeInUp"
                data-wow-delay=".3s"
                data-wow-duration="1s"
              >
                {/* IMAGE */}
                <Link
                  href={`/courses/${cat.slug}`}
                  className="ed-course__img"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="img-fluid"
                  />
                </Link>

                {/* BODY */}
                <div className="ed-course__body">
                  <Link
                    href={`/courses/${cat.slug}`}
                    className="ed-course__title"
                  >
                    <h5>{cat.name}</h5>
                    <p>
                      Explore courses under {cat.name}. Click to view
                      available programs and details.
                    </p>
                  </Link>

                  {/* BUTTONS */}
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

                      <Link
                        href={`/courses/${cat.slug}`}
                        className="login-btn bg-white rounded"
                      >
                        Read More
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
