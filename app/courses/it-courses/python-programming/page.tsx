import Breadcrumb from "@/app/components/Breadcrumb";
import Sidebar from "@/app/components/Sidebar";
import Link from "next/link";
export default function PythonProgramingPage() {
  return (
    <>
    <Breadcrumb title="PYTHON PROGRAMING" current="PYTHON PROGRAMING" />
    <section className="ed-course__details">
      <div className="container ed-container">
        <div className="row">
          <div className="col-lg-8 col-12">
            <div className="ed-course__details-content">
              <div className="ed-course__details-img">
                <img src="/assets/images/course/course-details/details-img-1.png" alt="course-details-img-1" />
                  <h3>PYTHON PROGRAMMING</h3>
                  <h4>COURSE OVERVIEW-</h4>

                  <p>Python is a computer programming language often used to build websites and software, automate tasks, and analyze data. Python is a general-purpose language, not specialized for any specific problems, and used to create various programmes.</p>
                  <p>The course teaches you the essential concepts of Python programming, and gives you an in-depth knowledge in data analytics, machine learning, data visualization, web scraping, and natural language processing. You will master the essential concepts of data types, tuples, lists, dicts, basic operators, and functions.</p>

                  <h3>Learning Objectives -:</h3>

                  <p>The learning objectives of this course are:</p>

                  <p>To understand why Python is a useful scripting language for developers.</p>

                  <p>To learn how to design and program Python applications.</p>

                  <p>To learn how to use lists, tuples, and dictionaries in Python programs.</p>

                  <p>To learn how to identify Python object types.</p>

                  <p>To learn how to use indexing and slicing to access data in Python programs.</p>

                  <p>To define the structure and components of a Python program.</p>

                  <p>To learn how to write loops and decision statements in Python.</p>

                  <p>To learn how to write functions and pass arguments in Python.</p>

                  <p>To learn how to build and package Python modules for reusability.</p>

                  <p>To learn how to read and write files in Python.</p>

                  <p>To learn how to design object‐oriented programs with Python classes.</p>

                  <p>To learn how to use class inheritance in Python for reusability.</p>

                  <p>To learn how to use exception handling in Python applications for error handling.</p>
                  
                  <h3>For anyone looking to switch careers into the tech world through coding, Python is a great place to start. It's relatively easy to learn and incredibly versatile, and it's used in a   variety of fields, from data science and machine learning to game design.</h3>

                  <h3>CORE FEATURES-</h3>
                  <p><strong>1. Portable Language:</strong></p>
                  <p>It is a cross-platform language. It can run on Linux, macOS, and Windows. For example, you can run the Python code for Windows in Linux or macOS, too.</p>

                  <p><strong>2. Easy to learn and use:</strong></p>
                  <p>It is easy to understand and easy to code, and anyone can learn Python within a few days. For example, a simple Python program to add two numbers is as follows:</p>
                  <p>a = 8<br/>
                     b = 9<br/>
                     print(a+b)</p>

                  <p><strong>3. Extensible Language:</strong></p>

                  <p>Code can be used to compile in C or C++ language so that it can be utilized for our Python code. This is achieved because it converts the program to byte code.</p>

                  <p><strong>4. Interpreted Language:</strong></p>
                  <p>Line-by-line execution of source code, converted into byte code; thus, compiling the code is not necessary, making it easy to debug if required.</p>

                  <p><strong>5. Object-Oriented Programming Language:</strong></p>
                  <p>It supports procedural, functional, structural, and also object-oriented language such as abstraction, encapsulation, inheritance, and polymorphism which is considered important by the Python coder.</p>

                  <p><strong>6. Other Advanced Programming Features:</strong></p>

                  <p>Python contains several advanced programming features such as generators (used to create iterators with a different approach that most other languages) and list comprehensions (used to create new lists from other iterables).</p>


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
