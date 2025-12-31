import Link from "next/link";

interface BreadcrumbProps {
  title: string;
  current: string;
}

export default function Breadcrumb({ title, current }: BreadcrumbProps) {
  return (
    <div className="section-bg hero-bg">
      {/* Start Breadcrumbs Area */}
      <section
        className="ed-breadcrumbs background-image"
        style={{
          backgroundImage:
            'url("/assets/images/hero/home-2/hero-bg.jpg")',
        }}
      >
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6 col-md-6 col-12">
              <div className="ed-breadcrumbs__content">
                <h3 className="ed-breadcrumbs__title text-light">{title}</h3>
                <ul className="ed-breadcrumbs__menu">
                  <li className="active">
                    <Link href="/" className="text-light">Home</Link>
                  </li>
                  <li className="text-light">/</li>
                  <li className="text-light">{current}</li>
                </ul>

              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Breadcrumbs Area */}
    </div>
  );
}
