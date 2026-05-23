import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { getPosts } from "@/lib/posts";
import { homepage } from "@/lib/site-data";

export default function PostsPage() {
  const posts = getPosts();

  return (
    <>
      <Header />
      <section
        id="blog"
        className={`blog-list-page${homepage.blog.overlay ? " overlay" : ""}`}
        style={{ backgroundImage: `url('${homepage.blog.bgImage}')` }}
      >
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="block">
                <h1 className="heading" dangerouslySetInnerHTML={{ __html: homepage.blog.title }} />
                {posts.map((post) => (
                  <div className="col-lg-6" key={post.slug}>
                    <article className="post wow fadeInLeft" data-wow-duration="300ms" data-wow-delay="300ms">
                      <div className="post-img">
                        <Image src={post.image} alt={post.title} className="img-responsive" width={280} height={220} />
                      </div>
                      <div className="post-content">
                        <h3>
                          <Link href={`/post/${post.slug}`}>{post.title}</Link>
                        </h3>
                        <p>{post.summary}</p>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
