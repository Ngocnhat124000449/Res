import Image from "next/image";
import Link from "next/link";
import { getPosts } from "@/lib/posts";
import { homepage } from "@/lib/site-data";

export function HeroArea() {
  return (
    <section id="hero-area" className={homepage.heroArea.overlay ? "overlay" : undefined}>
      <Image
        className="img-responsive"
        src={homepage.heroArea.bgImage}
        alt="Restaurant interior"
        width={1600}
        height={720}
        priority
      />
    </section>
  );
}

export function Gallery() {
  return (
    <section id="slider">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="block wow fadeInUp" data-wow-duration="500ms" data-wow-delay="300ms">
              <div className="title">
                <h3>{homepage.gallery.title}</h3>
              </div>
              <div className="gallery-slider">
                {homepage.gallery.images.map((image, index) => (
                  <a href={image} className="venobox" data-gall="sliderGallery" key={`${image}-${index}`}>
                    <Image className="img-responsive" src={image} alt="" width={263} height={190} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about-us">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="block">
              <Image
                className="img-responsive mx-auto"
                src={homepage.about.image}
                alt="Cooker"
                width={450}
                height={319}
              />
              <h1
                className="heading wow fadeInUp"
                data-wow-duration="400ms"
                data-wow-delay="500ms"
                dangerouslySetInnerHTML={{ __html: homepage.about.title }}
              />
              <p
                className="wow fadeInUp"
                data-wow-duration="300ms"
                data-wow-delay="600ms"
                dangerouslySetInnerHTML={{ __html: homepage.about.description }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BlogPreview() {
  const posts = getPosts().slice(0, 4);

  return (
    <section
      id="blog"
      className={homepage.blog.overlay ? "overlay" : undefined}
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
                      <Image
                        src={post.image}
                        alt={post.title}
                        className="img-responsive"
                        width={280}
                        height={220}
                      />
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
              <div className="text-center">
                <Link href="/post" className="btn btn-default">
                  All Post
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FoodMenu() {
  return (
    <section id="price">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="block">
              <h1
                className="heading wow fadeInUp"
                data-wow-duration="300ms"
                data-wow-delay="300ms"
                dangerouslySetInnerHTML={{ __html: homepage.pricing.title }}
              />
              <p className="wow fadeInUp" data-wow-duration="300ms" data-wow-delay="400ms">
                {homepage.pricing.description}
              </p>
              <div className="pricing-list">
                <div className="title">
                  <h3>{homepage.pricing.subtitle}</h3>
                </div>
                <ul>
                  {homepage.pricing.items.map((item) => (
                    <li className="wow fadeInUp" data-wow-duration="300ms" data-wow-delay="300ms" key={item.title}>
                      <div className="item">
                        <div className="item-title">
                          <h2>{item.title}</h2>
                          <div className="border-bottom" />
                          <span>{item.price}</span>
                        </div>
                        <p>{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Subscription() {
  return (
    <section
      id="subscribe"
      className={homepage.subscription.overlay ? "overlay" : undefined}
      style={{ backgroundImage: `url('${homepage.subscription.bgImage}')` }}
    >
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="block">
              <h1
                className="heading wow fadeInUp"
                data-wow-duration="300ms"
                data-wow-delay="300ms"
                dangerouslySetInnerHTML={{ __html: homepage.subscription.title }}
              />
              <p className="wow fadeInUp" data-wow-duration="300ms" data-wow-delay="400ms">
                {homepage.subscription.description}
              </p>
              <div className="subscription-form">
                <div id="mc_embed_signup">
                  <form action={homepage.subscription.formAction} method="post" target="_blank">
                    <div id="mc_embed_signup_scroll">
                      <div className="mc-field-group text-left">
                        <label htmlFor="mce-EMAIL">Email Address</label>
                        <div className="d-flex">
                          <input type="email" defaultValue="" name="EMAIL" className="required email" id="mce-EMAIL" />
                          <input type="submit" value="Subscribe" name="subscribe" className="button" />
                        </div>
                      </div>
                      <div style={{ position: "absolute", left: "-5000px" }} aria-hidden="true">
                        <input type="text" name={homepage.subscription.formName} tabIndex={-1} defaultValue="" />
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact-us">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="block">
              <h1
                className="heading wow fadeInUp"
                data-wow-duration="300ms"
                data-wow-delay="300ms"
                dangerouslySetInnerHTML={{ __html: homepage.contact.title }}
              />
              <h3 className="title wow fadeInLeft" data-wow-duration="500ms" data-wow-delay="300ms">
                {homepage.contact.subtitle}
              </h3>
              <form action={homepage.contact.formAction} method="POST">
                <div className="form-group wow fadeInDown" data-wow-duration="500ms" data-wow-delay="600ms">
                  <input type="email" name="email" className="form-control" placeholder="Write your email address here..." />
                </div>
                <div className="form-group wow fadeInDown" data-wow-duration="500ms" data-wow-delay="800ms">
                  <input type="text" name="name" className="form-control" placeholder="Write your full name here..." />
                </div>
                <div className="form-group wow fadeInDown" data-wow-duration="500ms" data-wow-delay="1000ms">
                  <textarea className="form-control" rows={3} name="message" placeholder="Write your message here..." />
                </div>
                <button
                  type="submit"
                  value="send"
                  className="btn btn-default wow bounceIn"
                  data-wow-duration="500ms"
                  data-wow-delay="1300ms"
                >
                  send your message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
