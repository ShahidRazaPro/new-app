const menuData = [
  {
    title: "Home",
    link: "/",
    active: true
  },
  
  {
    title: "Courses",
    link: "/courses",
    icon: "down",
    children: [
      {
        title: "EXAM & TEST PREPARATION",
        link: "/courses/exam-test-preparation", // ✅ main category link
        children: [
          { title: "IELTS", link: "/courses/exam-test-preparation/ielts" },
          { title: "OET", link: "/courses/exam-test-preparation/oet" },
          { title: "PTE ACADEMIC", link: "/courses/exam-test-preparation/pte-academic" },
          { title: "CELPIP", link: "/courses/exam-test-preparation/celpip" },
          { title: "SAT", link: "/courses/exam-test-preparation/sat" },
          { title: "TOEFL", link: "/courses/exam-test-preparation/toefl" }
        ]
      },
      {
        title: "COMPUTER COURSES",
        link: "/courses/computer-courses",
        children: [
          { title: "MS OFFICE", link: "/courses/computer-courses/ms-excel" },
          { title: "MS EXCEL", link: "/courses/computer-courses/ms-office" }
        ]
      },
      {
        title: "LANGUAGE COURSES",
        link: "/courses/language-courses",
        children: [
          { title: "SPOKEN ENGLISH", link: "/courses/language-courses/spoken-english-basic-level" },
          { title: "SPOKEN ARABIC", link: "/courses/language-courses/spoken-arabic-in-sharjah" },
          { title: "SPOKEN ENGLISH", link: "/courses/language-courses/spoken-english-advance-level" }
        ]
      },
      {
        title: "MEDICAL & HEALTHCARE",
        link: "/courses/medical-healthcare",
        children: [
          { title: "CERTIFIED CAREGIVER", link: "/courses/medical-healthcare/certified-caregiver" },
          {
            title: "CERTIFIED NURSING ASSISTANT",
            link: "/courses/medical-healthcare/certified-nursing-assistant"
          }
        ]
      },
      {
        title: "ACCOUNTS COURSES",
        link: "/courses/accounts-courses",
        children: [
          { title: "PEACHTREE", link: "/courses/accounts-courses/peachtree" },
          {
            title: "QUICKSBOOKS",
            link: "/courses/accounts-courses/quickbooks"
          },
          {
            title: "ZOHO",
            link: "/courses/accounts-courses/zoho"
          },
          {
            title: "TALLY",
            link: "/courses/accounts-courses/tally"
          },
          {
            title: "TAXATION",
            link: "/courses/accounts-courses/taxation"
          }
        ]
      },
      {
        title: "EMPLOYEMENT AND SOFT SKILLS",
        link: "/courses/employment-soft-skills",
        children: [
          { title: "PUBLIC SPEAKING", link: "/courses/employment-soft-skills/public-speaking" },
          {
            title: "PRESENTATION SKILLS",
            link: "/courses/employment-soft-skills/presentation-skills"
          },
          {
            title: "TIME MANAGEMENT",
            link: "/courses/employment-soft-skills/time-management"
          },
          {
            title: "INTERPERSONAL SKILLS",
            link: "/courses/employment-soft-skills/interpersonal-skills"
          },
          {
            title: "EMOTIONAL INTELLIGENCE",
            link: "/courses/employment-soft-skills/emotional-intelligence"
          },
           {
            title: "PROBLEM SOLVING",
            link: "/courses/employment-soft-skills/problem-solving"
          },
           {
            title: "INTERVIEW SKILLS",
            link: "/courses/employment-soft-skills/interview-skills"
          },
           {
            title: "BUSINESS ETIQUETTE",
            link: "/courses/employment-soft-skills/business-etiquette"
          },
           {
            title: "LEADERSHIP AND MANAGEMENT TRAINING",
            link: "/courses/employment-soft-skills/leadership-and-management-training"
          },
           {
            title: "BUSINESS COMMUNICATION",
            link: "/courses/employment-soft-skills/business-communication"
          },
           {
            title: "BUSINESS WRITING",
            link: "/courses/employment-soft-skills/business-writing"
          },
           {
            title: "BUSINESS ENGLISH",
            link: "/courses/employment-soft-skills/business-english"
          }
        ]
      },
      {
        title: "IT COURSES",
        link: "/courses/it-courses",
        children: [
          { title: "PYTHON PROGRAMMING", link: "/courses/it-courses/python-programming" },
          {
            title: "JOOMLA TRAINING",
            link: "/courses/it-courses/joomla-training"
          },
          {
            title: "WORDPRESS TRAINING",
            link: "/courses/it-courses/wordpress-training"
          },
          {
            title: "MYSQL TRAINING",
            link: "/courses/it-courses/mysql-training"
          },
          {
            title: "PHP TRAINING",
            link: "/courses/it-courses/php-training"
          },
           {
            title: "CYBER SECURITY",
            link: "/courses/it-courses/cyber-security"
          },
           {
            title: "C AND C++ TRAINING",
            link: "/courses/it-courses/c-and-c-plus-training"
          },
           {
            title: "WEBSITE DEVELOPMENT",
            link: "/courses/it-courses/website-development"
          },
           {
            title: "WEBSITE DESIGNING",
            link: "/courses/it-courses/website-designing"
          },
           {
            title: "ARTIFICIAL INTELLIGENCE",
            link: "/courses/it-courses/artificial-intelligence"
          }
        ]
      },
      {
        title: "MANAGEMENT COURSES",
        link: "/courses/management-courses",
        children: [
          { title: "CERTIFIED HUMAN RESOURCE MANAGEMENT", link: "/courses/management-courses/certified-human-resource-management" },
          { title: "CERTIFIED RELATIONSHIP MANAGEMENT", link: "/courses/management-courses/certified-relationship-management" }
        ]
      },
      {
        title: "DIGITAL MARKETING",
        link: "/courses/digital-marketing",
        children: [
          { title: "DIGITAL MARKETING", link: "/courses/digital-marketing/digital-marketing" },
          
        ]
      },
    ]
  },
  { title: "About", link: "/about" },
  { title: "Gallery", link: "/gallery" },
  { title: "Blog", link: "/blogs" },
  { title: "Contact Us", link: "/contact" }
];

export default menuData;
