import Breadcrumb from "@/app/components/Breadcrumb";
import Sidebar from "@/app/components/Sidebar";
import Link from "next/link";
export default function JoomlaTrainingPage() {
  return (
    <>
    <Breadcrumb title="JOOMLA TRAINING" current="JOOMLA TRAINING" />
    <section className="ed-course__details">
      <div className="container ed-container">
        <div className="row">
          <div className="col-lg-8 col-12">
            <div className="ed-course__details-content">
              <div className="ed-course__details-img">
                <img src="/assets/images/course/course-details/details-img-1.png" alt="course-details-img-1" />
                <h3>JOOMLA TRAINING SHARJAH</h3>
                <h4>COURSE OVERVIEW-</h4>

                <p>Joomla is an open source Content Management System (CMS), which is used to build websites and online applications.Joomla is developed using PHP, Object Oriented Programming, software design patterns and MySQL (used for storing the data).</p>

                <h3>LEARNING OBJECTIVES-</h3>

                <p><strong>1- Understanding Joomla Fundamentals:</strong></p>

                <ul className="srl">
                  <li>Define the purpose and features of Joomla as a content management system (CMS).</li>

                  <li>Explore the Joomla interface and administrative dashboard.</li>

                  <li>Understand the structure of Joomla websites, including components, modules, and plugins.</li>
                </ul>

                <p><strong>2- Installation and Setup:</strong></p>

                

                    <ul className="srl">
                  <li>Install Joomla on a web server or local development environment.</li>

                  <li>Configure basic settings such as site name, language, and timezone.</li>

                  <li>Understand the process of creating and connecting to a Joomla database.</li>

                       </ul>
                  
 
                <p><strong>3- Content Management:</strong></p>

                   <ul className="srl">
                  <li>Create, edit, and organize content using Joomla's article management system.</li>

                  <li>Utilize categories and tags to organize content effectively.</li>

                  <li>Understand the role of menus and menu items in navigation structure.</li>
                       </ul>
                  

               <p><strong>4-User Management:</strong></p>

                  <ul className="srl">
                  <li>Manage user accounts and permissions within Joomla.</li>

                  <li>Create user groups and assign appropriate permissions to control access levels</li>

                  <li>Understand user registration and authentication processes.</li>
                       </ul>

                       <p><strong>5- Template Customization:</strong></p>

                       <ul className="srl">
                       <li>Customize Joomla templates to match the desired website design.</li>

                       <li>Modify CSS styles, layout settings, and module positions.</li>

                       <li>Install and configure third-party templates for additional design options.</li>
                  </ul>

                  <h3>WHO SHOULD ATTEND?</h3>

                  <p>This course is for you if you are interested in creating your own website or planning to get a skill to create website for others using Joomla. This course also helps business owners to get more control and insight into their Joomla website. This course is designed for complete beginners.</p>

                  <h3>Core Features of Joomla -: </h3>

                  <p>Joomla is the most popular Content Management System. It is much more than just a powerful content management system.</p>


                  <p><strong>1- Content Managemen</strong></p>
                  
                  <p>Joomla's simplified three-tiered system of articles makes organizing the content a snap. The content can be organized in any way. Website users can rate articles, e-mail them to a friend, or automatically save a PDF.</p>

                  <p><strong>2- User Managemen</strong></p>

                 <p>Joomla has a built-in registration system that allows users to configure personal options. There are multiple user groups with various types of permissions on what users are allowed to access, edit, publish and administrate.</p>

                  <p><strong>3- Media Manage</strong></p>

                 <p>The Media Manager is the tool for easily managing media (image and others) files or folders. The Media Manager is integrated into the Article Editor tool to grab images and other files at any time.</p>

                  <p><strong>4- Contact Managemen</strong></p>

                 <p>The Contact Manager helps users to find the right person and their contact information. It also supports multiple contact forms going to specific individuals as well as groups.</p>

                  <p><strong>5- Banner Managemen</strong></p>

                 <p>It's easy to set up banners on Joomla powered web site using the Banner Manager, starting with creating a client profile. After adding campaigns and banners, impression numbers, special URLs and more can be pre-set.</p>

                  <p><strong>6- Search</strong></p>

                 <p>Joomla's search feature helps navigate users to most popular search items and provide the admin with search statistics.</p>

                  <p><strong>7- Web Links</strong></p>

                 <p>Providing link resources for site users is simple and can be sorted into categories, and even count every click.</p>
                 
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
