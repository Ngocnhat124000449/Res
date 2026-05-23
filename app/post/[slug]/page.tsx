import Image from "next/image";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { formatPostDate, getPost, getPosts, renderMarkdownParagraphs } from "@/lib/posts";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) return {};

  return {
    title: post.title,
    description: post.description
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  return (
    <>
      <Header />
      <section className="section blog-single-page">
        <div className="container">
          <div className="row">
            <div className="col-md-8 col-md-offset-2 text-center">
              <Image className="img-responsive post-thumb d-inline-block" src={post.image} alt={post.title} width={760} height={430} />
              <h1 className="post-title">{post.title}</h1>
              <ul className="list-inline mb-50 post-meta">
                <li className="list-inline-item">{formatPostDate(post.date)}</li>
              </ul>
            </div>
            <div className="col-md-8 col-md-offset-2">
              <div className="post-single-content">
                {renderMarkdownParagraphs(post.content).map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
