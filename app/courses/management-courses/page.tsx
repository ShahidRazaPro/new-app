import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

const courses = [
  { name: "CERTIFIED HUMANHEAL MANAGEMENT", slug: "certified-human-resource-management", image: "/assets/courses/management-courses/certified-human-resource-management/certified-human-resource-management.jpg" },
  { name: "CERTIFIED RELATIONSHIP MANAGEMENT", slug: "certified-relationship-management", image: "/assets/courses/management-courses/certified-relationship-management/certified-relationship-management.jpg" },
  
];

export default function MangementCoursesPage() {
  return (
    <>
      <Breadcrumb
        title="MANAGEMENT COURSES"
        current="MANAGEMENT COURSES"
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
                  href={`/courses/management-courses/${course.slug}`}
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
                    href={`/courses/management-courses/${course.slug}`}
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
                        href={`/courses/management-courses/${course.slug}`}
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
