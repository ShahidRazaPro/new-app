"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";
import Preloader from "./components/Preloader";
import Customcursor from "./components/Customcursor";
import Footer from "./components/Footer";
import Navbar from "./components/HomeNavbar";
import Bottom from "./components/Bottom";
import MainNavbar from "./components/MainNavbar";
import HomeNavbar from "./components/HomeNavbar";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {

  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/assets/plugins/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/plugins/css/animate.min.css" />
        <link rel="stylesheet" href="/assets/plugins/css/owl.carousel.min.css" />
        <link rel="stylesheet" href="/assets/plugins/css/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/assets/plugins/css/maginific-popup.min.css" />
        <link rel="stylesheet" href="/assets/plugins/css/nice-select.min.css" />
        <link rel="stylesheet" href="/assets/plugins/css/icofont.css" />
        <link rel="stylesheet" href="/assets/plugins/css/uicons.css" />
        <link rel="stylesheet" href="/style.css" />
      </head>
      <body className="element-wrapper">
        <Preloader/>
        <Customcursor />
        {/* ✅ Navbar logic */}
        {isHome ? <HomeNavbar /> : <MainNavbar />}
        <div id="smooth-wrapper">
          <div id="smooth-content">
            {children}
            <Footer />
          </div>
        </div>

        <Bottom />

        {/* Scripts */}
        <Script src="/assets/plugins/js/jquery.min.js" />
        <Script src="/assets/plugins/js/jquery-migrate.js" />
        <Script src="/assets/plugins/js/bootstrap.min.js" />
        <Script src="/assets/plugins/js/gsap/gsap.js" />
        <Script src="/assets/plugins/js/gsap/gsap-scroll-to-plugin.js" />
        <Script src="/assets/plugins/js/gsap/gsap-scroll-smoother.js" />
        <Script src="/assets/plugins/js/gsap/gsap-scroll-trigger.js" />
        <Script src="/assets/plugins/js/gsap/gsap-split-text.js" />
        <Script src="/assets/plugins/js/wow.min.js" />
        <Script src="/assets/plugins/js/owl.carousel.min.js" />
        <Script src="/assets/plugins/js/swiper-bundle.min.js" />
        <Script src="/assets/plugins/js/magnific-popup.min.js" />
        <Script src="/assets/plugins/js/jquery.counterup.min.js" />
        <Script src="/assets/plugins/js/waypoints.min.js" />
        <Script src="/assets/plugins/js/nice-select.min.js" />
        <Script src="/assets/plugins/js/backToTop.js" />
        <Script src="/assets/plugins/js/active.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
