import Link from "next/link";

import menuData from "@/app/components/menuData";
import HeaderMenuItem from "@/app/components/HeaderMenuItem";
import OffcanvasMenuItem from "./OffcanvasMenuItem";

export default function GlobalNavbar() {
  return (
<>
  {/* Start Mobile Menu Offcanvas */}
  <div
    className="modal mobile-menu-modal offcanvas-modal fade"
    id="offcanvas-modal"
  >
    <div className="modal-dialog offcanvas-dialog">
      <div className="modal-content">
        <div className="modal-header offcanvas-header">
          {/* Mobile Menu Logo */}
          <div className="offcanvas-logo">
            <Link href="/">
              <img src="/assets/images/logo.webp" alt="#" />
            </Link>
          </div>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          >
            <i className="fi fi-ss-cross" />
          </button>
        </div>
        <div className="mobile-menu-modal-main-body">
          {/* Mobile Menu Navigation */}
          <nav className="offcanvas__menu">
            <ul className="offcanvas__menu_ul">
              {menuData.map((menu, index) => (
                <li key={index} className="offcanvas__menu_li">
                  <Link
                    href={menu.link || "#"}
                    className="offcanvas__menu_item"
                  >
                    {menu.title}
                  </Link>
                  {menu.children && menu.children.length > 0 && (
                    <ul className="offcanvas__sub_menu">
                      {menu.children.map((child, idx) => (
                        <OffcanvasMenuItem key={idx} item={child} />
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  </div>
  {/* End Mobile Menu Offcanvas */}
  {/* Start Topbar Area  */}
  {/* End Topbar Area */}
  {/* Start Header Area */}
  <header className="ed-header ed-header--style4 ed-header--style5">
    <div className="container ed-container-expand">
      <div className="ed-header__inner">
        {/* Header Left */}
        <div className="ed-header__left--style2">
          <div className="ed-header__left-widget--style2">
            {/* Logo  */}
            <div className="ed-topbar__logo">
              <Link href="/">
                <img src="/assets/images/logo.webp" alt="logo" />
              </Link>
            </div>
          </div>
        </div>
        {/* Header Right */}
        <div className="ed-header__right">
          {/* Navigation Menu */}
        <nav className="ed-header__navigation">
          <ul className="ed-header__menu">
            {menuData.map((menu, index) => (
              <HeaderMenuItem key={index} item={menu} />
            ))}
          </ul>
        </nav>
          <div className="ed-header__action">
            <ul className="ed-topbar__info-social">
              <li>
                <a href="https://www.facebook.com/" target="_blank">
                  <img
                    src="/assets/images/icons/icon-dark-facebook.svg"
                    alt="icon-dark-facebook"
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
            <div className="ed-header__action">
              <div className="ed-topbar__info-buttons">
                <button
                  type="button"
                  className="register-btn"
                  data-bs-toggle="modal"
                  data-bs-target="#registerModal"
                >
                  Enquire
                </button>
              </div>
            </div>
            <div className="ed-header__menu">
              <button
                type="button"
                data-bs-toggle="offcanvas"
                data-bs-target="#edSidebar"
                aria-controls="offcanvasRight"
              >
                <img
                  src="/assets/images/icons/icon-grey-menu-3-line.svg"
                  alt="icon-grey-menu-3-line"
                />
              </button>
            </div>
          </div>
          {/* Mobile Menu Button */}
          <button
            type="button"
            className="mobile-menu-offcanvas-toggler"
            data-bs-toggle="modal"
            data-bs-target="#offcanvas-modal"
          >
            <span className="line" />
            <span className="line" />
            <span className="line" />
          </button>
          {/* End Mobile Menu Button */}
        </div>
      </div>
    </div>
  </header>
  {/* End Header Area */}
</>
 
);}
