import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

const courses = [
  { name: "PYTHONPROGRAMMING", slug: "python-programming", image: "/assets/courses/it-courses/python-programming/python-programming.jpg" },
  { name: "JOOMLATRAINING", slug: "joomla-training", image: "/assets/courses/it-courses/joomla-training/joomla-training.jpg" },
  { name: "WORDPRESSTRAINING", slug: "wordpress-training", image: "/assets/courses/it-courses/wordpress-training/wordpress-training.jpg" },
  { name: "MYSQLTRANING", slug: "mysql-training", image: "/assets/courses/it-courses/mysql-training/mysql-training.jpg" },
  { name: "PHPTRANING", slug: "php-training", image: "/assets/courses/it-courses/php-training/php-training.jpg" },
  { name: "CYBERSECURITY", slug: "cyber-security", image: "/assets/courses/it-courses/cyber-security/cyber-security.jpg" },
  { name: "CANDC++Training", slug: "c-and-c-plus-training", image: "/assets/courses/it-courses/c-and-c-plus-training/c-and-c++-training.jpg" },
  { name: "WEBSITEDEVELOPMENT", slug: "website-development", image: "/assets/courses/it-courses/website-development/website-development.jpg" },
  { name: "WEBSITEDEESIGNING", slug: "website-designing", image: "/assets/courses/it-courses/website-designing/website-designing.jpg" },
  { name: "ARTIFICIALINTELLIGENCE", slug: "artificial-intelligence", image: "/assets/courses/it-courses/artificial-intelligence/artificial-intelligence.jpg" },


  
];

export default function ITCoursesPage() {
  return (
    <>
      <Breadcrumb
        title="IT COURSES"
        current="IT COURSES"
      />

      <main style={{ padding: "40px" }}>
        <div className="row">
          {courses.map((course) => (
            <div
              className="col-lg-6 col-xl-4 col-md-6 col-12"
              key={course.slug}
            >
              <div
                className="ed-course__card wow fadeInUp"
                data-wow-delay=".3s"
                data-wow-duration="1s"
              >
                {/* IMAGE */}
                <Link
                  href={`/courses/it-courses/${course.slug}`}
                  className="ed-course__img"
                >
                  <img
                    src={course.image}
                    alt={course.name}
                    className="img-fluid"
                  />
                </Link>

                {/* BODY */}
                <div className="ed-course__body">
                  <Link
                    href={`/courses/it-courses/${course.slug}`}
                    className="ed-course__title"
                  >
                    <h5>{course.name}</h5>
                    <p>
                      Complete preparation for {course.name}. Click to
                      explore course details.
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
                        href={`/courses/it-courses/${course.slug}`}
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
