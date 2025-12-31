import Breadcrumb from "@/app/components/Breadcrumb";
import Sidebar from "@/app/components/Sidebar";
import Link from "next/link";
export default function CyberSecurityPage() {
  return (
    <>
    <Breadcrumb title="CYBER SECURITY" current="CYBER SECURITY" />
    <section className="ed-course__details">
      <div className="container ed-container">
        <div className="row">
          <div className="col-lg-8 col-12">
            <div className="ed-course__details-content">
              <div className="ed-course__details-img">
                <img src="/assets/images/course/course-details/details-img-1.png" alt="course-details-img-1" />
                <h3>CYBER SECURITY TRAINING SHARJAH</h3>
                <h4>COURSE OVERVIEW-</h4>
                <p>Cyber security is the practice of defending computers, servers, mobile devices, electronic systems, networks, and data from malicious attacks. It's also known as information technology security or electronic information security.Cybersecurity is the practice of protecting systems, networks, and programs from digital attacks.</p>

                <h3>LEARNING OBJECTIVES-</h3>
                <p><strong>1. Understanding Cybersecurity Fundamentals:</strong></p>

                <ul className="srl">
                  <li>Define cybersecurity and its importance in protecting digital assets.</li>

                  <li>Identify various types of cyber threats, including malware, phishing, ransomware, and social engineering attacks</li>
                </ul>

                <p><strong>2.Exploring Cybersecurity Concepts:</strong></p>

                <ul className="srl">
                  <li>Understand key cybersecurity concepts such as confidentiality, integrity, availability, and non-repudiation (CIA Triad).</li>

                  <li>Learn about the principles of defense-in-depth, least privilege, and separation of duties.</li>
                </ul>

                <p><strong>3. Understanding Cybersecurity Policies and Regulations:</strong></p>

                <ul className="srl">
                  
                  <li>Familiarize with cybersecurity laws, regulations, and compliance standards (e.g., GDPR, HIPAA, PCI DSS).</li>

                  
                  <li>Understand the importance of compliance and its implications for organizations.</li>
                </ul>

                <p><strong>4. Identifying Security Vulnerabilities:</strong></p>

                <ul className="srl">

                  <li>Learn how to identify common security vulnerabilities in networks, systems, and applications.</li>

                  <li>Explore techniques for vulnerability assessment and penetration testing.</li>

                </ul>

                <p><strong>5. Implementing Security Controls:</strong></p>

                <ul className="srl">

                  <li>Understand the role of security controls in mitigating cyber risks.</li>

                  <li>Learn how to implement technical controls such as firewalls, antivirus software, encryption, and intrusion detection systems (IDS).</li>

                </ul>

                <h3>WHO SHOULD ATTEND?</h3>

                <p><strong>IT Professionals:</strong> IT professionals working in roles such as network administrators, system administrators, IT managers, and cybersecurity analysts can benefit from this course to enhance their knowledge and skills in cybersecurity practices and technologies.</p>

                <p><strong>Security Analysts and Engineers:</strong> Security analysts and engineers seeking to deepen their understanding of cybersecurity principles, techniques, and tools can attend this course to advance their careers and improve their effectiveness in detecting and mitigating cyber threats.</p>

                <p><strong>Software Developers:</strong> Software developers interested in understanding cybersecurity best practices, secure coding techniques, and application security principles can attend this course to enhance the security of their software products and contribute to building more secure systems.</p>

                <p><strong>Business Owners and Managers:</strong> Business owners, executives, and managers responsible for cybersecurity strategy, governance, and compliance can attend this course to gain insights into cybersecurity risks, regulations, and best practices for protecting their organizations from cyber threats.</p>

                <p><strong>Security Consultants and Auditors:</strong> Security consultants, auditors, and compliance professionals can attend this course to enhance their expertise in assessing cybersecurity risks, conducting security audits, and advising organizations on improving their cybersecurity posture.</p>

                <p><strong>Law Enforcement and Legal Professionals:</strong> Law enforcement officers, legal professionals, and investigators involved in cybercrime investigations and prosecutions can attend this course to gain a better understanding of cybersecurity concepts, methodologies, and legal frameworks.</p>

                <p><strong>Students and Aspiring Professionals:</strong> Students pursuing degrees or certifications in cybersecurity, computer science, information technology, or related fields can attend this course to gain foundational knowledge and practical skills in cybersecurity, preparing them for entry-level positions in the industry.</p>

                <p><strong>Anyone Interested in Cybersecurity:</strong> Individuals with a general interest in cybersecurity and a desire to learn about protecting digital assets, mitigating cyber threats, and enhancing cybersecurity awareness can attend this course to acquire valuable knowledge and skills applicable to various personal and professional contexts.</p>

                <p>Overall, the Cybersecurity course is suitable for anyone interested in understanding cybersecurity principles, practices, and technologies, regardless of their background or level of expertise in the field. Whether you're a beginner or an experienced professional, this course provides valuable insights and practical skills for addressing cybersecurity challenges in today's digital landscape.</p>

                <h3>CORE FEATURES-</h3>


                <p><strong>Coverage for external threats:</strong>According to the PurpleSec 2021’s report, around 27% of cyber attacks and incidents come from external sources. The external threats look like phishing, Denial of Services, vulnerable web applications, malicious email attachments, etc.</p>

                <p><strong>Cloud-based security services:</strong>Cloud-based security services are the backend brain of various security systems. It has a wide array of tools for analytics and threat intelligence. These services aggregate monitoring endpoints for security and infuse machine learning models to improve the scanning for all-inclusive purposes. Masters in Cyber Security with specialization in cloud guide aspirants to master such skills.</p>

                <p><strong>Defense against internal threats:</strong>Even though most of the cyber threats come from external sources, occasionally, the employee within an organization can pose a threat also. According to the 2020 Cybersecurity Insiders Threat Report, 68 percent of organizations feel vulnerable to insider attacks. In most cases, internal threats occur due to employee mistakes, misconfiguration, or substandard employee choices, or bad actors. However, a reliable security system and a team of excellent cybersecurity experts can mitigate such threats from an organization.</p>

                <p><strong>Threat detection, prevention, and response:</strong>According to the survey published by CISO magazine, 35 percent of CISO professionals want an all-inclusive security system that can block almost all (95 out of 100) attacks. Furthermore, they also want that platform to track and provide a spontaneous alert for those attacks that it cannot block. MS Cyber Security or M.Sc.</p>

                <p><strong>Proper security analytics:</strong>Every industry leverages something productive out of good analytics – so the security industry. It is easier to point your finger at calculated and logically predicted threats. A good security analysis also helps in risk monitoring and quickly reacting to the scenario before it happens.</p>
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
