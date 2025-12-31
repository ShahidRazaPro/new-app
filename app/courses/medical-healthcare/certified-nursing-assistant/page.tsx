import Breadcrumb from "@/app/components/Breadcrumb";
import Sidebar from "@/app/components/Sidebar";
import Link from "next/link";
export default function CertifiedNursingAssistantPage() {
  return (
    <>
    <Breadcrumb title="CERTIFIED NURSING ASSISTANT" current="CERTIFIED NURSING ASSISTANT" />
    <section className="ed-course__details">
      <div className="container ed-container">
        <div className="row">
          <div className="col-lg-8 col-12">
            <div className="ed-course__details-content">
              <div className="ed-course__details-img">
                <img src="/assets/images/course/course-details/details-img-1.png" alt="course-details-img-1" />
                <h3>CERTIFIED NURSING ASSISTANT TRAINING</h3>

                <h4>Course Overview: </h4>

                <p>Elite Stars Easy Learn Institute is one of the best institutes in Sharjah to impart Certified Nursing Assistant Course. Our Certified Nursing Assistant (CNA) training and exam preparation is accredited and tested by American Medical Certification Association (AMCA), US.</p>

                <p>Job of a Nursing Assistant is to assist basic care under the direction of an onsite licensed nursing staff or a doctor. This comprehensive program covers essential topics and techniques vital for success in the nursing assistant field.</p>

                <h4>Learning Objectives:</h4>

                <p>Understand the roles and responsibilities of a nursing assistant.</p>

                <p>Gain proficiency in patient care techniques, including vital signs monitoring, personal hygiene assistance, and mobility assistance.</p>

                <p>Learn infection control procedures and safety protocols.</p>

                <p>Familiarize yourself with medical terminology commonly used in healthcare settings.</p>

                <p>Develop effective communication skills for interacting with patients, families, and healthcare professionals.</p>

                <p>Prepare thoroughly for the AMCA Nursing Assistant Certification examination.</p>

                <h4>Who should attend (Eligibility Requirements):</h4>

                <p>Individuals aspiring to become certified nursing assistants (CNAs).</p>

                <p>Students pursuing careers in healthcare.</p>

                <p>Healthcare professionals seeking to enhance their skills and credentials.</p>

                <p>Anyone interested in providing compassionate care to patients in various healthcare settings.</p>

                <p>Must be at least 17 years of age.</p>

                <p>Must possess a high school diploma (or equivalent).</p>

                <p>Agree & adhere to the AMCA Code of Ethic.</p>

                <h3>Core Features:</h3>

                <p><strong>Expert Instruction:</strong> Our instructors are experienced professionals in the healthcare field, providing comprehensive guidance and support throughout the course.</p>

                <p><strong>Interactive Learning:</strong> Engage in hands-on activities, simulations, and discussions to reinforce key concepts and practical skills.</p>

                <p><strong>Customized Curriculum:</strong> Our curriculum is tailored to meet the requirements of the AMCA Nursing Assistant Certification examination, ensuring thorough preparation and confidence for success.</p>

                <p><strong>Flexible Learning Options:</strong> Choose from flexible scheduling options, including in-person classes, online sessions, and hybrid models, to accommodate diverse learning preferences and busy schedules.</p>

                <p><strong>Ongoing Support:</strong> Receive ongoing support and guidance from instructors and staff to address questions, concerns, and individual learning needs.</p>

                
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
