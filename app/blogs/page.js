import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export default async function PostsPage() {
  
  const res = await fetch(
    "https://api.easylearnshj.com/mobileapp.asmx/blogs",
    { cache: "no-store" }
  );

  const text = await res.text();

  // ✅ SAFE JSON extract
  const start = text.indexOf("[");
  const end = text.lastIndexOf("]");
  const posts =
    start !== -1 && end !== -1
      ? JSON.parse(text.slice(start, end + 1))
      : [];

  return (
    <>
      <Breadcrumb title="Blogs" current="Blogs" />

      <div className="container py-5">
        <div className="row">
          {posts.map((post) => (
            <div className="col-lg-4 col-md-6 mb-4" key={post.id}>
              <div className="card h-100 shadow-sm">

                {post.Image && (
                  <img
                    src={post.Image}
                    className="card-img-top img-fluid"
                    alt={post.title}
                  />
                )}

                <div className="card-body">
                  <h5 className="card-title">{post.title}</h5>

                  <p className="card-text">
                    {post.Description
                      ?.replace(/<[^>]*>/g, "")
                      .split(" ")
                      .slice(0, 30)
                      .join(" ")}
                    ...
                  </p>
                </div>

                <div className="card-footer bg-white border-0">
                  <Link
                    href={`/blogs/${post.id}`}
                    className="btn btn-primary btn-sm"
                  >
                    Read More
                  </Link>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
