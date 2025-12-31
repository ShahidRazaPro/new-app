import Breadcrumb from "@/app/components/Breadcrumb";
import Sidebar from "@/app/components/Sidebar";
import Link from "next/link";
export default function WebsiteDesigningPage() {
  return (
    <>
    <Breadcrumb title="WEBSITE DESIGNING" current="WEBSITE DESIGNING" />
    <section className="ed-course__details">
      <div className="container ed-container">
        <div className="row">
          <div className="col-lg-8 col-12">
            <div className="ed-course__details-content">
              <div className="ed-course__details-img">
                <img src="/assets/images/course/course-details/details-img-1.png" alt="course-details-img-1" />
                <h3>WEBSITE  DESIGNING</h3>
                <h4>COURSE OVERVIEW-</h4>
                <p>Web design refers to the design of websites. It usually refers to the user experience aspects of website development rather than software development. Web design is the creation of websites and pages to reflect a company’s brand and information and ensure a user-friendly experience. Appearance and design are incorporated as vital elements whether you’re designing a website, mobile app or maintaining content on a web page. Gaining web design skills can help you in applying for roles where your creativity could help a business improve their brand, their message and their bottom line. </p>

                <h3>LEARNING OBJECTIVES-</h3>
                <ul className="srl">
                  <li>Basics of Web Designing</li>
         
                  <li>Multimedia and its Applications</li>
         
                  <li>Web Technologies</li>
         
                  <li>Introduction to Web Design & Applications</li>
         
                  <li>Computer Graphics</li>
         
                  <li>Mathematical Structure for Computer Science</li>
         
                  <li>HTML</li>
         
                  <li>CSS</li>
         
                  <li>JavaScript</li>
         
                  <li>Bootstrap</li>
         
                  <li>Adobe Dreamweaver</li>
         
                  <li>Adobe Flash</li>
         
                  <li>Available Softwares for Graphic Designing</li>
         
                  <li>Animation Techniques</li>
                </ul>
                <h3>WHO SHOULD ATTEND?</h3>

                <p><strong>Aspiring Web Designers:</strong> Individuals interested in pursuing a career in web design can attend this course to gain the necessary skills and knowledge to create visually appealing and functional websites.</p>

                <p><strong>Graphic Designers:</strong> Graphic designers looking to expand their skill set and transition into web design can attend this course to learn about web-specific design principles, tools, and techniques.</p>

                <p><strong>Web Developers:</strong> Web developers who want to enhance their design skills and create more visually appealing user interfaces can attend this course to learn about design fundamentals and best practices.</p>

                <p><strong>Small Business Owners and Entrepreneurs:</strong> Small business owners and entrepreneurs who want to create their own websites or manage their existing websites can attend this course to learn how to design and maintain professional-looking websites.</p>

                <p><strong>Marketing Professionals:</strong> Marketing professionals who want to gain a better understanding of web design principles and improve the effectiveness of their online marketing efforts can attend this course to learn about user experience design, conversion optimization, and other relevant topics.</p>

                <p><strong>Content Creators and Bloggers:</strong> Content creators, bloggers, and online publishers who want to enhance the visual appeal of their websites and improve user engagement can attend this course to learn about web design principles, layout design, and typography.</p>

                <p><strong>Students and Freelancers:</strong> Students pursuing degrees in design, computer science, marketing, or related fields can attend this course to supplement their academic learning and gain practical skills in web design. Freelancers looking to offer web design services can also benefit from this course to enhance their expertise and attract clients.</p>

                <p><strong>Career Switchers:</strong> Individuals looking to switch careers or explore new opportunities in the field of web design can attend this course to acquire the necessary skills and knowledge to pursue a career in this field.</p>

                <p>Anyone Interested in Learning Web Design: Individuals with a general interest in web design and a desire to learn how to create websites can attend this course, regardless of their background or prior experience. This course is suitable for beginners as well as those with some knowledge of design or programming.</p>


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
