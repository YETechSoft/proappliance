'use client';

import React, { useEffect, useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import LoadScreen from '@/component/LoadScreen/LoadScreen';
import BookOnline from '@/component/BookOnline/BookOnline';
import { blogs, blogsShort } from '@/data/data';
import './blogdetail.css';
import Head from 'next/head';

export default function BlogPage() {
  const params = useParams();
  const [blog, setBlog] = useState<any | null>(null);

  useEffect(() => {
    if (params?.slug) {
      const foundBlog = blogs.find((item) => item.slug === params.slug);
      if (foundBlog) {
        setBlog(foundBlog);
      } else {
        notFound();
      }
    }
  }, [params?.slug]);

  if (!blog) return <LoadScreen />;

  const url = `https://proapplianceexpress.com/blog/${blog.slug}`;
  const imageUrl = blog.imgUrl || '/og-image.jpg';
  const summary =
    blogsShort.find((blogItem) => blogItem.slug === blog.slug)?.desc ||
    blog.h2Title1_text ||
    blog.h3Title1_text;
  const renderSteps = (...steps: Array<string | undefined>) => {
    const availableSteps = steps.filter((step): step is string => Boolean(step));
    return availableSteps.length > 0 ? (
      <ol>
        {availableSteps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    ) : null;
  };

  return (
    <main id="main" className="blogdetail">
      <Head>
        <title>{`${blog.title} | Pro Appliance Express Blog`}</title>
        <meta
          name="description"
          content={
            blog.description ||
            'Explore expert tips and repair guides for your home appliances.'
          }
        />
        <meta
          property="og:title"
          content={`${blog.title} | Pro Appliance Express Blog`}
        />
        <meta
          property="og:description"
          content={
            blog.description ||
            'Explore expert tips and repair guides for your home appliances.'
          }
        />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={imageUrl} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="Pro Appliance Express" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={blog.title} />
        <meta
          name="twitter:description"
          content={
            blog.description ||
            'Explore expert tips and repair guides for your home appliances.'
          }
        />
        <meta name="twitter:image" content={imageUrl} />
        <meta name="twitter:site" content="@ProApplianceExpress" />
      </Head>

      <div className="blogdetail-page-hero">
        <div className="container">
          <nav className="blogdetail-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <i className="bi bi-chevron-right" aria-hidden="true" />
            <Link href="/blog">Blog</Link>
            <i className="bi bi-chevron-right" aria-hidden="true" />
            <span aria-current="page">{blog.title}</span>
          </nav>

          <div className="blogdetail-intro">
            <h1>{blog.title}</h1>
            <Image
              className="blogdetail-photo"
              src={blog.imgUrl}
              alt={blog.title}
              width={570}
              height={435}
              sizes="(min-width: 1400px) 625px, (min-width: 992px) 46vw, (min-width: 768px) 720px, 100vw"
              priority
            />
            <div className="blogdetail-summary">
              <p className="blogdetails-date">{blog.date}</p>
              <p>{summary}</p>
              <div className="blogdetail-actions">
                <BookOnline />
                <Link className="blogdetail-back-link" href="/blog">
                  Back to all articles
                  <i className="bi bi-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <article className="container blogdetail-content">
        <div className="blogdetail-items">
          {blog.h2Title1 && <h2>{blog.h2Title1}</h2>}
          {blog.h2Title1_text && <p>{blog.h2Title1_text}</p>}
          {!blog.h2Title1 && blog.h3Title1_text && (
            <p>{blog.h3Title1_text}</p>
          )}
          {blog.blog_img && (
            <figure className="blogdetail-items-img">
              <Image
                src={blog.blog_img}
                alt={`${blog.title} article illustration`}
                width={1200}
                height={800}
                sizes="(min-width: 900px) 760px, 100vw"
              />
            </figure>
          )}
          {blog.h3Title1 && (
            <>
              <h3>{blog.h3Title1}</h3>
              {blog.h3Title1_text && <p>{blog.h3Title1_text}</p>}
            </>
          )}
          {blog.h3Title2 && <h3>{blog.h3Title2}</h3>}
          {blog.h3Title2Text && <p>{blog.h3Title2Text}</p>}
          {renderSteps(
            blog.h3Title2Text1_1,
            blog.h3Title2Text1_2,
            blog.h3Title2Text1_3,
            blog.h3Title2Text1_4,
          )}
          {blog.h3Title3 && <h3>{blog.h3Title3}</h3>}
          {blog.h3Title3Text && <p>{blog.h3Title3Text}</p>}
          {blog.h4Title1 && <h4>{blog.h4Title1}</h4>}
          {blog.h4Title1Text && <p>{blog.h4Title1Text}</p>}
          {blog.h4Title1Text1 && <p>{blog.h4Title1Text1}</p>}
          {renderSteps(blog.h4Title1Text1_1, blog.h4Title1Text1_2)}
          {blog.h4Title2 && <h4>{blog.h4Title2}</h4>}
          {blog.h4Title2Text && <p>{blog.h4Title2Text}</p>}
          {renderSteps(
            blog.h4Title2Text1_1,
            blog.h4Title2Text1_2,
            blog.h4Title2Text1_3,
          )}
          {blog.h4Title3 && <h4>{blog.h4Title3}</h4>}
          {blog.h4Title3Text && <p>{blog.h4Title3Text}</p>}
          {renderSteps(
            blog.h4Title3Text1_1,
            blog.h4Title3Text1_2,
            blog.h4Title3Text1_3,
            blog.h4Title3Text1_4,
          )}
          {blog.h4Title4 && <h4>{blog.h4Title4}</h4>}
          {blog.h4Title4Text && <p>{blog.h4Title4Text}</p>}
          {renderSteps(
            blog.h4Title4Text1_1,
            blog.h4Title4Text1_2,
            blog.h4Title4Text1_3,
          )}
          {blog.h3Title4 && <h3>{blog.h3Title4}</h3>}
          {blog.h3Title4Text && <p>{blog.h3Title4Text}</p>}
          {blog.h4Title5 && <h4>{blog.h4Title5}</h4>}
          {blog.h4Title5Text && <p>{blog.h4Title5Text}</p>}
          {renderSteps(
            blog.h4Title5Text1_1,
            blog.h4Title5Text1_2,
            blog.h4Title5Text1_3,
            blog.h4Title5Text1_4,
          )}
          {blog.h4Title6 && <h4>{blog.h4Title6}</h4>}
          {blog.h4Title6Text && <p>{blog.h4Title6Text}</p>}
          {blog.h4Title7 && <h4>{blog.h4Title7}</h4>}
          {blog.h4Title7Text && <p>{blog.h4Title7Text}</p>}
          {blog.h3Title5 && <h3>{blog.h3Title5}</h3>}
          {blog.h3Title5Text && <p>{blog.h3Title5Text}</p>}
          {blog.h3Title5Text2 && <p>{blog.h3Title5Text2}</p>}
          {blog.h3Title6 && <h3>{blog.h3Title6}</h3>}
          {blog.h3Title6Text && <p>{blog.h3Title6Text}</p>}
        </div>
      </article>

      <section
        className="featured-blogs-section"
        aria-labelledby="related-articles-heading"
      >
        <div className="container">
          <header className="featured-blogs-head">
            <div>
              <p className="featured-blogs-eyebrow">Keep reading</p>
              <h2 id="related-articles-heading">Related articles</h2>
            </div>
          </header>
          <div className="featured-blogs">
            {blogs
              .filter((relatedBlog) => relatedBlog.slug !== blog.slug)
              .map((relatedBlog) => (
                <Link
                  href={`/blog/${relatedBlog.slug}`}
                  key={relatedBlog.id}
                  className="featured-blogs-item"
                >
                  <Image
                    src={relatedBlog.imgUrl}
                    alt=""
                    width={570}
                    height={435}
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                  <div className="featured-item-content">
                    <time>{relatedBlog.date}</time>
                    <h3>{relatedBlog.title}</h3>
                    <span>
                      Read article
                      <i className="bi bi-arrow-right" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </main>
  );
}
