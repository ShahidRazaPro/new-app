import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

const courses = [
  { name: "IELTS", slug: "ielts", image: "/assets/courses/exam-test-preparation/ielts/ielts.jpg" },
  { name: "OET", slug: "oet", image: "/assets/courses/exam-test-preparation/oet/oet.jpg" },
  { name: "PTE Academic", slug: "pte-academic", image: "/assets/courses/exam-test-preparation/pte-academic/pte.jpg" },
  { name: "CELPIP", slug: "celpip", image: "/assets/courses/exam-test-preparation/celpip/celpip.jpg" },
  { name: "SAT", slug: "sat", image: "/assets/courses/exam-test-preparation/sat/sat.jpg" },
  { name: "TOEFL", slug: "toefl", image: "/assets/courses/exam-test-preparation/toefl/toefl.jpg" },
];

export default function ExamTestPreparationPage() {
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
                  href={`/courses/exam-test-preparation/${course.slug}`}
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
                    href={`/courses/exam-test-preparation/${course.slug}`}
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
                        href={`/courses/exam-test-preparation/${course.slug}`}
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
