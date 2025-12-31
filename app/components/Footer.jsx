"use client";

import Link from "next/link";

export default function Footer() {

  return (
  <>
  {/* Start Footer Area */}
  <footer className="ed-footer section-bg-color-1 position-relative">
    {/* Footer Top */}
    <div className="ed-footer__top position-relative">
      <div className="container ed-container">
        <div className="row g-0">
          <div className="col-lg-4 col-md-6 col-12">
            <div className="ed-footer__widget ed-footer__about">
              <Link href="/" className="ed-footer__logo">
                <img src="/assets/images/logo.webp" alt="footer-logo" />
              </Link>
              <p className="ed-footer__about-text">
                Elite Stars Easy Learn Institute- A destination for aspirants
                who are seeking to advance their awareness and to excel, in
                academics or revamp their careers. We guide, we mould, we refine
                you, and stride together to fulfill your destiny and see you
                smile.
              </p>
              <ul className="ed-footer__about-social">
                <li>
                  <a href="https://www.facebook.com/" target="_blank">
                    <img
                      src="/assets/images/icons/icon-dark-facebook.svg"
                      alt="icon-dark-facebook"
                    />
                  </a>
                </li>
                <li>
                  <a href="https://www.twitter.com/" target="_blank">
                    <img
                      src="/assets/images/icons/icon-dark-twitter.svg"
                      alt="icon-dark-twitter"
                    />
                  </a>
                </li>
                <li>
                  <a href="https://www.dribbble.com/" target="_blank">
                    <img
                      src="/assets/images/icons/icon-dark-dribbble.svg"
                      alt="icon-dark-dribbble"
                    />
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/" target="_blank">
                    <img
                      src="/assets/images/icons/icon-dark-instagram.svg"
                      alt="icon-dark-instagram"
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-2 col-md-6 col-12">
            <div className="ed-footer__widget">
              <h4 className="ed-footer__widget-title">Links</h4>
              <ul className="ed-footer__widget-links">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/about">About</Link>
                </li>
                <li>
                  <Link href="/staff">Staff</Link>
                </li>
                <li>
                  <Link href="/gallery">Gallery</Link>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
                <li>
                  <Link href="/privacy-policy">Privacy Policy</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 col-12">
            <div className="ed-footer__widget">
              <h4 className="ed-footer__widget-title">Courses</h4>
              <ul className="ed-footer__widget-links">
                <li><Link href="/courses/exam-test-preparation">Exam &amp; Test Preparation</Link></li>
                <li><Link href="/courses/computer-courses">Computer Courses</Link></li>
                <li><Link href="/courses/language-courses">Language Courses</Link></li>
                <li><Link href="/courses/medical-healthcare">Medical &amp; Healthcare</Link></li>
                <li><Link href="/courses/accounts-course">Accounts Courses</Link></li>
                <li><Link href="/courses/employment-soft-skills">Employment/soft Skills</Link></li>
                <li><Link href="/courses/it-courses">It Courses</Link></li>
                <li><Link href="/courses/management-courses">Management Courses</Link></li>
                <li><Link href="/courses/digital-marketing">Digital Marketing</Link></li>
              </ul>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 col-12">
            <div className="ed-footer__widget newsletter-widget">
              <h4 className="ed-footer__widget-title">Subscribe</h4>
              <div className="ed-footer__newsletter">
                <p className="ed-footer__about-text">
                  Enter your email address to register to our newsletter
                  subscription
                </p>
                <form
                  action="#"
                  method="post"
                  className="ed-footer__newsletter-form"
                >
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                  required="gtrue "
                  />
                  <button type="submit" className="ed-btn">
                    Subscribe Now
                    <i className="fi fi-rr-arrow-small-right" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Footer Bottom */}
    <div className="ed-footer__bottom">
      <div className="container ed-container">
        <div className="row">
          <div className="col-12">
            <p className="ed-footer__copyright-text">
              Copyright © 2025 Easy Learn Institute . All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </div>
  </footer>
  {/* End Footer Area  */}
</>

  );
}
