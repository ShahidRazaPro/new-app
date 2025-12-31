import Breadcrumb from "@/app/components/Breadcrumb";
import Sidebar from "@/app/components/Sidebar";
import Link from "next/link";
export default function CertifiedCaregiverPage() {
  return (
    <>
    <Breadcrumb title="CERTIFIED CAREGIVER" current="CERTIFIED CAREGIVER" />
    <section className="ed-course__details">
      <div className="container ed-container">
        <div className="row">
          <div className="col-lg-8 col-12">
            <div className="ed-course__details-content">
              <div className="ed-course__details-img">
                <img src="/assets/images/course/course-details/details-img-1.png" alt="course-details-img-1" />
              </div>
            </div>
            </div>
            <div className="col-lg-4 col-12">
              <Sidebar /> 
            </div>
          </div>
        </div>
    </section>
    </>
  );
}
