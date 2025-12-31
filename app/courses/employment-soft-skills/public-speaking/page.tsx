import Breadcrumb from "@/app/components/Breadcrumb";
import Sidebar from "@/app/components/Sidebar";
import Link from "next/link";
export default function PublicSpeakingPage() {
  return (
    <>
    <Breadcrumb title="PUBLIC SPEAKING" current="PUBLIC SPEAKING" />
    <section className="ed-course__details">
      <div className="container ed-container">
        <div className="row">
          <div className="col-lg-8 col-12">
            <div className="ed-course__details-content">
              <div className="ed-course__details-img">
                <img src="/assets/images/course/course-details/details-img-1.png" alt="course-details-img-1" />
                 <h3>PUBLIC SPEAKING</h3>
                 <h4>COURSE OVERVIEW -</h4>

                 <p>The Public Speaking Mastery course is designed to equip participants with the essential skills and confidence needed to excel in public speaking. Through a combination of theory, practice, and feedback, participants will learn how to craft and deliver engaging speeches, captivate audiences, and handle challenging speaking situations with ease.</p>

                 <h3>LEARNING OBJECTIVE -</h3>

                <p><strong>Peech Structure and Organization:</strong> Develop the ability to structure speeches effectively, including crafting compelling introductions, informative bodies, and memorable conclusions.</p>

                <p><strong>Verbal Communication Skills:</strong> Improve vocal techniques such as projection, modulation, articulation, and pacing for engaging and effective delivery.</p>

                <p><strong>ENon-verbal Communication Skills:</strong> Develop proficiency in non-verbal communication, including body language, gestures, facial expressions, and eye contact, to convey confidence and credibility.</p>

                <p><strong>Confidence Building:</strong> Overcome stage fright and build confidence through targeted exercises, visualization techniques, and mindset shifts.</p>

                <p><strong>Audience Engagement Techniques:</strong> Master strategies for capturing and maintaining audience attention through storytelling, humor, interactive elements, and audience interaction.</p>

                <p><strong>Handling Q&A Sessions:</strong> Prepare effectively for Q&A sessions by anticipating questions, organizing thoughts, and crafting concise responses.</p>

                <p><strong>Persuasive Speaking Techniques:</strong> Learn techniques for crafting persuasive arguments, using evidence, and leveraging rhetorical devices to influence and persuade audiences effectively.</p>

                <p><strong>Practice and Feedback:</strong> Participate in practice sessions to apply learned techniques and receive constructive feedback from peers and instructors.</p>

                <p><strong>Personal Growth and Development:</strong> Foster personal growth and development by setting goals, reflecting on progress, and identifying areas for further improvement.</p>

                <p><strong>Application and Continued Learning:</strong> Apply acquired skills and techniques to create compelling and impactful speeches in various personal and professional contexts.</p>

                <h3>WHO SHOULD ATTEND?</h3>

                <p>This course is ideal for anyone looking to enhance their public speaking skills, regardless of their level of experience. Whether you're a professional seeking to advance your career, an entrepreneur looking to pitch ideas effectively, a student preparing for presentations, or someone simply aiming to boost confidence in speaking situations, this course will provide valuable techniques and strategies to help you become a more confident, engaging, and persuasive speaker. Join us to unlock your full potential and excel in public speaking.</p>

                <h3>CORE FEATURES-</h3>

                <p><strong>Expert Instruction:</strong> Benefit from expert guidance from seasoned public speaking coaches who provide personalized feedback and support throughout the course.</p>

                <p><strong>Practical Exercises:</strong> Engage in a variety of practical exercises, including impromptu speeches, structured presentations, and mock interviews, to hone your public speaking skills in real-world scenarios.</p>

                <p><strong>Confidence Building:</strong> Overcome stage fright and build confidence through targeted exercises and techniques designed to boost self-assurance and resilience in public speaking situations.</p>

                <p><strong>Speech Structure and Delivery:</strong> Learn how to structure speeches effectively, craft compelling content, and deliver presentations with clarity, charisma, and impact.</p>

                <p><strong>Audience Engagement Strategies:</strong> Discover techniques for engaging and captivating audiences, including storytelling, humor, interactive elements, and audience interaction.</p>

                <p><strong>Vocal and Non-verbal Communication:</strong> Develop vocal techniques for projection, modulation, and articulation, as well as non-verbal communication skills such as body language, gestures, and eye contact.</p>

                <p><strong>Persuasive Speaking Techniques:</strong> Master the art of persuasion through advanced speaking techniques, including persuasive storytelling, rhetorical devices, and effective use of evidence and logic.</p>

                <p><strong>Handling Q&A Sessions:</strong> Gain strategies for effectively managing Q&A sessions, handling challenging questions, and maintaining composure under pressure.</p>

                <p><strong>Ongoing Support and Resources:</strong> Access additional resources, practice opportunities, and post-course support to continue refining your public speaking skills and achieving long-term success.</p>

                <p><strong>Personalized Development Plan:</strong> Receive personalized feedback and guidance to create a tailored development plan that addresses your specific strengths, weaknesses, and goals in public speaking.</p>

                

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
