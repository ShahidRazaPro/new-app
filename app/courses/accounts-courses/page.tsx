import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

const courses = [
  { name: "PEACHTREE", slug: "peechtree", image: "/assets/courses/accounts-courses/peachtree/peachtree.jpg" },
  { name: "QUICKBOOKS", slug: "quickbooks", image: "/assets/courses/accounts-courses/quickbooks/quickbooks.jpg" },
  { name: "ZOHO", slug: "zoho", image: "/assets/courses/accounts-courses/zoho/zoho.jpg" },
  { name: "BASICACCOUNTING", slug: "basic-accounting", image: "/assets/courses/accounts-courses/basic-accounting/basic-accounting.jpg" },
  { name: "TALLY", slug: "tally", image: "/assets/courses/accounts-courses/tally/tally.jpg" },
  { name: "TAXATION", slug: "taxation", image: "/assets/courses/accounts-courses/taxation/taxation.jpg" },
  
];

export default function AccountCoursesPage() {
  return (
    <>
      <Breadcrumb
        title="EXAM & TEST PREPARATION"
        current="EXAM & TEST PREPARATION"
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
                  href={`/courses/accounts-courses/${course.slug}`}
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
                    href={`/courses/accounts-courses/${course.slug}`}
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
                        href={`/courses/accounts-courses/${course.slug}`}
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
