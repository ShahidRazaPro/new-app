import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

const courses = [
  { name: "PUBLICSPEAKING", slug: "public-speaking", image: "/assets/courses/employment-soft-skills/public-speaking/public-speaking.jpg" },
  { name: "PRESENTATIONSKILLS", slug: "presentation-skills", image: "/assets/courses/employment-soft-skills/presentation-skills/presentation-skills.jpg" },
  { name: "TIMEMANAGEMENT", slug: "time-management", image: "/assets/courses/employment-soft-skills/time-management/time-management.jpg" },
  { name: "INTERPERSONALSKILLS", slug: "interpersonal-skills", image: "/assets/courses/employment-soft-skills/interpersonal-skills/interpersonal-skills.jpg" },
  { name: "EMOTIONALINTELLIGENCE", slug: "emotional-intelligence", image: "/assets/courses/employment-soft-skills/emotional-intelligence/emotional-intelligence.jpg" },
  { name: "PROBLEMSOLVING", slug: "problem-solving", image: "/assets/courses/employment-soft-skills/problem-solving/problem-solving.jpg" },
  { name: "INTERVIEWSKILLS", slug: "interview-skills", image: "/assets/courses/employment-soft-skills/interview-skills/interview-skills.jpg" },
  { name: "BUSINESSETIQUETTE", slug: "business-etiquette", image: "/assets/courses/employment-soft-skills/business-etiquette/business-etiquette.jpg" },
  { name: "LEADERSHIPANDMANAGEMENTTRAINING", slug: "leadership-and-management-training", image: "/assets/courses/employment-soft-skills/leadership-and-management-training/leadership-and-management-training.jpg" },
  { name: "BUSINESSCOMMUNICCATION", slug: "business-communication", image: "/assets/courses/employment-soft-skills/business-communication/business-communication.jpg" },
  { name: "BUSINESSWRITING", slug: "business-writing", image: "/assets/courses/employment-soft-skills/business-writing/business-writing.jpg" },
  { name: "BUSINESSENGLISH", slug: "business-english", image: "/assets/courses/employment-soft-skills/business-english/business-english.jpg" },
 
];

export default function EmploymentSoftSkillsPage() {
  return (
    <>
      <Breadcrumb
        title="EMPLOYMENT AND SOFT SKILLS"
        current="EMPLOYMENT AND SOFT SKILLS"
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
                  href={`/courses/employment-soft-skills/${course.slug}`}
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
                    href={`/courses/employment-soft-skills/${course.slug}`}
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
                        href={`/courses/employment-soft-skills/${course.slug}`}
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
