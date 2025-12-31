import Breadcrumb from "@/app/components/Breadcrumb";
import Sidebar from "@/app/components/Sidebar";
import Link from "next/link";
export default function WebsiteDevelopmentPage() {
  return (
    <>
    <Breadcrumb title="WEBSITE DEVELOPMENT" current="WEBSITE DEVELOPMENT" />
    <section className="ed-course__details">
      <div className="container ed-container">
        <div className="row">
          <div className="col-lg-8 col-12">
            <div className="ed-course__details-content">
              <div className="ed-course__details-img">
                <img src="/assets/images/course/course-details/details-img-1.png" alt="course-details-img-1" />
                <h3>WEBSITE DEVELOPMENT</h3>
                <h4>COURSE OVERVIEW-</h4>
                <p>This course introduces students to the fundamental concepts and techniques of website development. Students will learn essential skills for creating interactive and dynamic websites using HTML, CSS, and JavaScript. The course covers topics such as web design principles, responsive design, client-side scripting, and introduction to server-side technologies.</p>

                <h3>LEARNING OBECTIVES-</h3>

                <p>1- Understand the basic structure and components of a website:</p>

                  <ul className="srl">
                    <li>Define the components of a website.</li>

                    <li>Explain the role of HTML, CSS, and JavaScript in web development.</li>

                    </ul>

                    <p>2- Develop proficiency in HTML for creating web page content and structure:</p>

                    <ul className="srl">
                      <li>Write HTML code to create basic web page structures.</li>
                      
                      <li>Apply semantic markup to enhance accessibility and SEO.</li>
                    </ul>

                    <p>3- Apply CSS for styling and layout of web pages:</p>

                    <ul className="srl">
                      <li>Use CSS to style text, fonts, colors, and backgrounds.</li>

                      <li>Implement layout techniques such as Flexbox and Grid.</li>
                    </ul>

                    <p>4- Implement JavaScript to add interactivity and dynamic behavior to web pages:</p>

                    <ul className="srl">

                      <li>Write JavaScript code to handle events and user interactions.</li>

                      <li>Manipulate the DOM to dynamically update page content.</li>
                    </ul>
                    
                    <p>5- Design responsive websites that adapt to various screen sizes and devices:</p>

                    <ul className="srl">
                      <li>Apply responsive design principles using media queries.</li>
                   
                      <li>Utilize CSS frameworks like Bootstrap for responsive layouts.</li>
                    </ul>

                    <h3>WHO SHOULD ATTEND?</h3>

                    <p>The course is open to learners from diverse backgrounds and experiences who are motivated to learn about website development and willing to engage in hands-on projects and activities to build practical skills.</p>

                    <h3>CORE FEATURES-</h3>

                    <p><strong>Hands-on Projects:</strong> The course includes practical, hands-on projects that allow students to apply the concepts and skills they learn in real-world scenarios. These projects enable participants to build their own websites from scratch, reinforcing their understanding of HTML, CSS, and JavaScript.</p>

                    <p><strong>Interactive Learning Materials:</strong> The course provides interactive learning materials such as video tutorials, interactive coding exercises, and quizzes to engage students and enhance their understanding of key concepts. These materials cater to different learning styles and encourage active participation.</p>

                    <p><strong>Experienced Instructors:</strong> The course is led by experienced instructors who are knowledgeable in web development and passionate about teaching. Instructors provide guidance, feedback, and support throughout the course to help students succeed.</p>
  
                    <p><strong>Collaborative Learning Environment:</strong> Participants have the opportunity to collaborate with peers on group projects, fostering teamwork and communication skills. Collaborative learning activities encourage knowledge sharing and problem-solving among students.</p>

                    <p><strong>Flexibility and Accessibility:</strong> The course is designed to be flexible and accessible, allowing participants to learn at their own pace and from any location with an internet connection. Course materials are available online, enabling students to access them at their convenience.</p>

                    <p><strong>Practical Skills Development:</strong> The course focuses on developing practical skills that are directly applicable to building websites. Participants learn how to create responsive and visually appealing websites using industry-standard tools and techniques.</p>

                    <p><strong>Career Preparation:</strong> The course equips participants with the foundational skills needed for a career in web development. Participants learn about career pathways in the field and receive guidance on how to further their education and pursue career opportunities in web development.</p>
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
