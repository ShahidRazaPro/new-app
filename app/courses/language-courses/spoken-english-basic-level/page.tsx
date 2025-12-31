import Breadcrumb from "@/app/components/Breadcrumb";
import Sidebar from "@/app/components/Sidebar";
import Link from "next/link";
export default function SpokenEnglishBasicPage() {
  return (
    <>
    <Breadcrumb title="SPOKEN ENGLISH BASIC LEVEL" current="SPOKEN ENGLISH BASIC LEVEL" />
    <section className="ed-course__details">
      <div className="container ed-container">
        <div className="row">
          <div className="col-lg-8 col-12">
            <div className="ed-course__details-content">
              <div className="ed-course__details-img">
                <img src="/assets/images/course/course-details/details-img-1.png" alt="course-details-img-1" />
                 <h3>SPOKEN ENGLISH BASIC LEVEL</h3>

                <h4>Course Overview:</h4>

                <p>Welcome to Elite Stars Easy Learn Institute's Basic Level Spoken English Course at Rolla Sharjah! This course is designed for individuals who are new to the English language. It focuses on building a strong foundation in Spoken English through interactive and engaging lessons.</p>

                <h3>Learning Objectives:</h3>

                <p><strong>Vocabulary and Pronunciation:</strong> Develop basic vocabulary and pronunciation skills.</p>

                <p><strong>Confident Everyday Conversations:</strong> Build confidence in simple everyday conversations.</p>

                <p><strong>Understanding Grammar:</strong> Understand and use essential grammar structures.</p>

                <h3>Who should attend?</h3>

                <p>This course is perfect for:</p>
                
                <p>Beginners with little knowledge of English.</p>

                <p>Individuals looking to build a solid foundation in Spoken English.</p>

                <p>Professionals seeking to improve their communication skills in the workplace.</p>

                <p>Students aiming to enhance their English language proficiency for academic purposes.</p>

                <p>Anyone who wants to feel more confident and comfortable while speaking English in everyday situations.</p>

                <h3>Core Features</h3>

                <p>Our Basic Level Spoken English Classes offer a unique learning experience with the following core features:</p>

                <p><strong>Interactive Sessions:</strong> Engage in dynamic, interactive classes that focus on practical application rather than rote learning.</p>

                <p><strong>Small Groups:</strong> Enjoy personalized attention in small class settings for effective learning.</p>

                <p><strong>Experienced Instructors:</strong> Learn from experienced and dedicated instructors committed to your language development.</p>

                <p><strong>Real-life Scenarios:</strong> Practice English in real-life scenarios through role-plays and situational exercises.</p>

                <p><strong>Flexible Schedule:</strong> Choose from a variety of class timings to fit your busy schedule.</p>

                <p><strong>Progress Assessments:</strong> Receive regular feedback and assessments to track your improvement throughout the course.</p>

                <h3>Course Outline:</h3>

                <p><strong>Grammar Fundamentals:</strong> Nouns, verbs, adjectives, and basic sentence structure. Introduction to tenses for effective communication</p>


                <p><strong>Building Vocabulary:</strong> Everyday expressions and phrases. Vocabulary expansion for common situations.</p>

                <p><strong>Pronunciation Mastery:</strong> Emphasis on correct pronunciation</p>

                <p><strong>Effective Listening Skills:</strong> Strategies for active listening</p>

                <p><strong>Fluent Speaking Techniques:</strong> Overcoming hesitation and building confidence. Public speaking tips for clear and articulate expression</p>

                <p><strong>Interactive Conversational Practice:</strong> Role-play exercises for real-life scenarios. Group discussions to enhance communication skills</p>

                <p><strong>Cultural Context in Communication:</strong> Understanding cultural nuances in English communication</p>

                <p><strong>Progress Assessments and Feedback:</strong> Constructive feedback for continuous improvement</p>

                <p><strong>Course Conclusion and Next Steps:</strong> Guidance on advancing to the next level of spoken English proficiency</p>

                <h3>Why choose Elite Stars Easy Learn Institute?</h3>

                <p><strong>Dedicated and Experienced Instructors:</strong> Benefit from the expertise of our dedicated instructors who bring years of experience to the classroom.</p>

                <p><strong>Personalized Learning Approach:</strong> Enjoy a tailored learning experience that caters to individual needs and learning styles.</p>

                <p><strong>Supportive Learning Environment:</strong> Immerse yourself in a positive and encouraging atmosphere that fosters growth and confidence.</p>

                <p><strong>Inclusive Accessibility:</strong> Elite Stars Easy Learn Institute is committed to making language learning accessible to everyone, regardless of background or prior language knowledge.</p>

                <p><strong>Belief in Accessibility:</strong> Embrace our philosophy that language learning should be within reach for all individuals, fostering inclusivity and diversity in our learning community.</p>

                <p>Our institute stands out for its dedicated and experienced instructors, personalized learning approach, and supportive learning environment. At Elite Stars Easy Learn Institute, we believe in making language learning accessible to everyone.</p>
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
