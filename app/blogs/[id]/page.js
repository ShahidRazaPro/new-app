import Breadcrumb from "@/app/components/Breadcrumb";

async function getBlogDetails(id) {
  const res = await fetch(
    "https://api.easylearnshj.com/mobileapp.asmx/blogdetails",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ blogid: Number(id) }),
      cache: "no-store",
    }
  );

  if (!res.ok) {
    console.error("API failed");
    return null;
  }

  const text = await res.text();

  const start = text.indexOf("[");

  const end = text.lastIndexOf("]");
  
  const posts =
    start !== -1 && end !== -1
      ? JSON.parse(text.slice(start, end + 1))
      : [];
  
      return posts.length > 0 ? posts[0] : null;
}

export default async function BlogDetailsPage({ params }) {
  
  const { id } = await params; 
  
  console.log("Blog ID Param:", id);

  const post = await getBlogDetails(id);

  if (!post) {
    return <h2 style={{ padding: 40 }}>Blog not found</h2>;
  }

  console.log("Blog Title:", post.title);

  return (
    <> 
      <Breadcrumb title="Blogs" current="Blogs" />
      <div style={{ padding: 40 }}>
      <img src={post.Image} className="card-img-top img-fluid" alt={post.title}/>
      <h4>{post.title}</h4>
      {post.Description}
    </div>
    
    </>
  );
}
