import About from "../static/About";
import Contact from "../static/Contact";
import Gallery from "../static/Gallery";

export default async function Page({ params }) {
  
  const { page } = await params;

  const PAGES = {
    about: <About/>,
    contact: <Contact/>,
    gallery: <Gallery/>,
  };

  return PAGES[page] || <h1>404 – Page Not Found</h1>;
}
