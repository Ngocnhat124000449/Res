import Image from "next/image";
import Link from "next/link";
import { getPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site-data";

export function Footer() {
  const posts = getPosts().slice(0, 3);

  return (
    <>
      <section id="footer">
        <div className="container">
          <div className="row">
            <div className="col-md-4">
              <div className="block wow fadeInLeft" data-wow-delay="200ms">
                <h3 dangerouslySetInnerHTML={{ __html: siteConfig.footer.contactInfoTitle }} />
                <div className="info">
                  <ul>
                    {siteConfig.footer.contactItem.map((item) => (
                      <li key={item.title}>
                        <h4>
                          <i className={item.icon} />
                          {item.title}
                        </h4>
                        <a href={item.link}>{item.content}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="block wow fadeInLeft" data-wow-delay="700ms">
                <h3 dangerouslySetInnerHTML={{ __html: siteConfig.footer.blogTitle }} />
                <div className="blog">
                  <ul>
                    {posts.map((post) => (
                      <li key={post.slug}>
                        <h4>
                          <Link href={`/post/${post.slug}`}>{post.title}</Link>
                        </h4>
                        <p>{new Date(post.date).toLocaleDateString("en-US")}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="block wow fadeInLeft" data-wow-delay="1100ms">
                <div className="gallary">
                  <h3 dangerouslySetInnerHTML={{ __html: siteConfig.footer.galleryTitle }} />
                  <ul className="gallery">
                    {siteConfig.footer.gallery.map((image, index) => (
                      <li key={`${image}-${index}`}>
                        <a href={image} className="venobox" data-gall="footerGallery">
                          <Image
                            className="img-responsive"
                            src={image}
                            alt=""
                            width={96}
                            height={70}
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="social-media-link">
                  <h3 dangerouslySetInnerHTML={{ __html: siteConfig.footer.socialTitle }} />
                  <ul>
                    {siteConfig.footer.socialLink.map((item) => (
                      <li key={item.icon}>
                        <a href={item.link}>
                          <i className={`fa fa-${item.icon}`} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer id="footer-bottom">
        <div className="container">
          <div className="row">
            <div className="col-md-12 col-sm-12">
              <div className="block">
                <p>{siteConfig.copyright}</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
